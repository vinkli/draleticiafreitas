#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Verificacao local/CI do site da Dra. Leticia Freitas (sem dependencias externas).

Confere:
  - WhatsApp: todos os links wa.me usam o numero canonico (tools/site-data.json).
  - Links internos: href/src que apontam para o proprio site resolvem para arquivo existente.
  - Canonical: cada pagina tem <link rel="canonical"> com o host canonico (www).
  - JSON-LD: todo bloco application/ld+json e JSON valido e usa o host canonico nos @id/url.
  - Sitemap: cada <loc> aponta para arquivo existente; paginas principais estao na sitemap.
  - CSP (aviso): paginas que ainda usam script-src com 'unsafe-inline'.

Uso:
  python tools/check_site.py            # raiz do repositorio
  python tools/check_site.py --root .   # idem, explicito

Saida: lista de ERROS (quebram o build, exit 1) e AVISOS (nao quebram).
"""
import os, re, sys, json, argparse, glob

ERRORS = []
WARNINGS = []

def err(msg): ERRORS.append(msg)
def warn(msg): WARNINGS.append(msg)

def load_data(root):
    with open(os.path.join(root, "tools", "site-data.json"), encoding="utf-8") as f:
        return json.load(f)

def html_files(root):
    out = []
    for path in glob.glob(os.path.join(root, "**", "*.html"), recursive=True):
        rel = os.path.relpath(path, root).replace("\\", "/")
        # ignora artefatos de tooling/scratch, se houver
        if rel.startswith("tools/") or rel.startswith(".git/"):
            continue
        out.append(rel)
    return sorted(out)

def resolve_internal(root, src_rel, href):
    """Retorna caminho no disco esperado para um link interno, ou None se for externo/ancora."""
    h = href.strip()
    if not h or h.startswith("#") or h.startswith("mailto:") or h.startswith("tel:"):
        return None
    if re.match(r"^[a-zA-Z]+:", h):  # http:, https:, data:, etc.
        return None
    # remove query/fragment
    h = h.split("#", 1)[0].split("?", 1)[0]
    if not h:
        return None
    if h.startswith("/"):
        base = root
        rel = h[1:]
    else:
        base = os.path.join(root, os.path.dirname(src_rel))
        rel = h
    target = os.path.normpath(os.path.join(base, rel))
    if target.endswith(os.sep) or h.endswith("/") or rel == "":
        cand = os.path.join(target, "index.html")
        return cand
    if os.path.isdir(target):
        return os.path.join(target, "index.html")
    return target

def check_html(root, rel, data):
    path = os.path.join(root, rel)
    html = open(path, encoding="utf-8").read()
    host = data["canonical_host"]
    wa = data["whatsapp_e164"]

    # WhatsApp
    for m in set(re.findall(r"wa\.me/(\d+)", html)):
        if m != wa:
            err(f"{rel}: numero de WhatsApp divergente em wa.me/{m} (esperado {wa})")

    # Links internos (href e src)
    for attr in ("href", "src"):
        for h in re.findall(rf'{attr}="([^"]+)"', html):
            target = resolve_internal(root, rel, h)
            if target is None:
                continue
            if not os.path.exists(target):
                err(f"{rel}: link interno quebrado {attr}=\"{h}\" (nao encontrei {os.path.relpath(target, root)})")

    # Canonical (404 e isento)
    can = re.search(r'<link[^>]+rel="canonical"[^>]+href="([^"]+)"', html)
    if rel != "404.html":
        if not can:
            err(f"{rel}: sem <link rel=\"canonical\">")
        elif not can.group(1).startswith(host):
            err(f"{rel}: canonical nao usa host canonico: {can.group(1)}")

    # JSON-LD valido + host canonico
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            obj = json.loads(block)
        except json.JSONDecodeError as e:
            err(f"{rel}: JSON-LD invalido ({e})")
            continue
        blob = json.dumps(obj, ensure_ascii=False)
        # qualquer URL do proprio dominio deve usar o host www
        for u in re.findall(r'https?://(?:www\.)?draleticiafreitas\.com\.br[^"]*', blob):
            if not u.startswith(host):
                err(f"{rel}: JSON-LD usa host nao canonico: {u}")

    # CSP (aviso): unsafe-inline em script-src
    csp = re.search(r'Content-Security-Policy"\s+content="([^"]+)"', html)
    if csp and re.search(r"script-src[^;]*'unsafe-inline'", csp.group(1)):
        warn(f"{rel}: CSP ainda permite script-src 'unsafe-inline' (externalize o JS para remover)")

    return can.group(1) if can else None

def check_sitemap(root, data, canon_by_page):
    sm = os.path.join(root, "sitemap.xml")
    if not os.path.exists(sm):
        err("sitemap.xml ausente")
        return
    xml = open(sm, encoding="utf-8").read()
    locs = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml)
    host = data["canonical_host"]
    sm_paths = set()
    for loc in locs:
        if not loc.startswith(host):
            err(f"sitemap: loc fora do host canonico: {loc}")
            continue
        p = loc[len(host):]
        sm_paths.add(p.rstrip("/") or "/")
        target = resolve_internal(root, "sitemap.xml", p if p else "/")
        if target and not os.path.exists(target):
            err(f"sitemap: {loc} sem arquivo correspondente")
    # paginas publicas que deveriam estar na sitemap
    for rel, canon in canon_by_page.items():
        if rel == "404.html" or canon is None:
            continue
        p = canon[len(host):] if canon.startswith(host) else None
        if p is None:
            continue
        key = p.rstrip("/") or "/"
        if key not in sm_paths:
            warn(f"sitemap: pagina publica fora da sitemap: {rel} ({canon})")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=".")
    args = ap.parse_args()
    root = os.path.abspath(args.root)
    data = load_data(root)

    canon_by_page = {}
    for rel in html_files(root):
        canon_by_page[rel] = check_html(root, rel, data)

    check_sitemap(root, data, canon_by_page)

    print("== Verificacao do site ==")
    print(f"Paginas analisadas: {len(canon_by_page)}")
    if WARNINGS:
        print(f"\nAVISOS ({len(WARNINGS)}):")
        for w in WARNINGS: print("  - " + w)
    if ERRORS:
        print(f"\nERROS ({len(ERRORS)}):")
        for e in ERRORS: print("  - " + e)
        print("\nFALHOU")
        return 1
    print("\nOK: nenhum erro.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
