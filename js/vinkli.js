/* Vinkli · Primeiro Ano — logica cliente (estatica, sem back-end, sem PII).
   Extraido do HTML para permitir CSP com script-src 'self'. */
(function(){
"use strict";
/* =========================================================================
   Vinkli · Primeiro Ano, lógica cliente (estática, sem back-end, sem PII)
   Princípio de produto: SÓ "Fizemos" pontua. Abrir/ler um card nunca conta.
   Progresso vive em localStorage, apenas neste dispositivo.
   ========================================================================= */

/* ---- Dados: Fase 1 (0 a 3m), 12 cards pós-natais validados (Vol.0 V1 a V12) ---- */
var DOM = {
  emocional:"Emocional · Vínculo", linguagem:"Linguagem · Voz",
  motor:"Motor", cognitivo:"Cognitivo"
};
var CARDS = [
 {n:1,dom:"emocional",titulo:"Pele a Pele",faixa:"Semana de vida 1",ancora:"O melhor lugar do mundo tem 36,6°C.",mat:"Nenhum",tempo:"30 min ou mais",local:"Maternidade ou casa",dif:"Fácil",passos:["Coloque o bebê nu sobre o seu peito logo após o parto.","Cubra os dois com um cobertor morno.","Deixe o bebê escutar o seu coração.","Permaneça imóvel e respire devagar."],pq:"Regula temperatura e cortisol e libera oxitocina em mãe e bebê.",tag:"Apego · Termorregulação · Oxitocina"},
 {n:2,dom:"emocional",titulo:"Responder ao Choro",faixa:"Semana de vida 2",ancora:"Responder ao choro é o começo do diálogo.",mat:"Nenhum",tempo:"Sempre que chora",local:"Qualquer lugar",dif:"Fácil",passos:["Pegue o bebê no colo quando ele chorar.","Tente identificar: fome, frio, dor, cansaço.","Responda com voz calma e toque firme.","Nomeie o que ele pode estar sentindo."],pq:"Constrói segurança emocional, responder ao choro não gera 'mimo'.",tag:"Apego Seguro · Regulação Emocional"},
 {n:3,dom:"linguagem",titulo:"Parentês",faixa:"Semana de vida 3",ancora:"Fale como se ele entendesse. Porque, no fundo, entende.",mat:"Nenhum",tempo:"Durante os cuidados",local:"Qualquer lugar",dif:"Fácil",passos:["Durante a troca, vá nomeando cada ação.","Use tom suave e melodioso.","Faça pausas longas, deixe ele 'responder'.","Vocabulário rico é sempre bem-vindo."],pq:"Ativa mais regiões do córtex auditivo do que a fala adulta comum.",tag:"Aquisição da Linguagem · Neurobiologia"},
 {n:4,dom:"motor",titulo:"Reflexo de Preensão",faixa:"Semana de vida 4",ancora:"Aquele aperto no seu dedo não é força. É instinto.",mat:"Seu dedo",tempo:"5 min",local:"Qualquer lugar",dif:"Fácil",passos:["Ofereça seu dedo à palma da mão do bebê.","Observe o aperto reflexo automático.","Tente soltar devagar e note a resistência.","Repita com dedos e mãos diferentes."],pq:"Aproveita uma janela única de exploração sensório-motora antes dos 4 meses.",tag:"Reflexos Primitivos · Neurologia Neonatal"},
 {n:5,dom:"cognitivo",titulo:"Preto e Branco",faixa:"Semana de vida 5",ancora:"O cérebro vê contraste antes de ver cor.",mat:"Cartões de alto contraste (preto e branco)",tempo:"10 a 15 min",local:"Qualquer lugar",dif:"Fácil",passos:["Segure um cartão a uns 25 cm do rosto do bebê.","Mova devagar para ele acompanhar com os olhos.","Troque o cartão a cada 30 a 60 segundos.","Note quanto tempo ele fixa em cada padrão."],pq:"Responde ao alto contraste, ideal para a visão nas primeiras semanas.",tag:"Neurofisiologia Visual · Agudeza Visual"},
 {n:6,dom:"emocional",titulo:"Massagem do Bebê",faixa:"Semana de vida 6",ancora:"Cada toque diz: você é amado.",mat:"Óleo vegetal neutro",tempo:"10 a 15 min",local:"Local aquecido",dif:"Fácil",passos:["Aqueça o óleo entre as suas mãos.","Comece pelas pernas com movimentos longos.","Passe para barriga, peito e braços.","Mantenha o olhar e fale suavemente."],pq:"Melhora sono, favorece o ganho de peso e reduz o cortisol do bebê.",tag:"Regulação Autonômica · Apego"},
 {n:7,dom:"motor",titulo:"Tempo de Barriga",faixa:"Semana de vida 7",ancora:"Dez minutos de barriga pra baixo valem meses de desenvolvimento.",mat:"Tapete firme",tempo:"10 a 15 min",local:"No chão",dif:"Médio",passos:["Coloque o bebê de bruços numa superfície firme.","Fique à frente dele, na altura dos olhos.","Chame a atenção dele com a sua voz.","Comece com 2 min e aumente aos poucos."],pq:"Fortalece pescoço e costas, a base pra sentar e engatinhar depois.",tag:"Desenvolvimento Motor · Controle Postural"},
 {n:8,dom:"linguagem",titulo:"Proto-conversa",faixa:"Semana de vida 8",ancora:"Esperar a vez é a primeira gramática.",mat:"Nenhum",tempo:"5 a 10 min",local:"Qualquer lugar",dif:"Fácil",passos:["Fale uma frase curta para o bebê.","Faça uma pausa longa e olhe para ele.","Quando ele emitir um som, responda como se fosse fala.","Crie a alternância: você, ele, você, ele."],pq:"Desenvolve os fundamentos de turno da conversa, base da linguagem.",tag:"Pragmática · Linguística do Desenvolvimento"},
 {n:9,dom:"cognitivo",titulo:"Causa e Efeito",faixa:"Semana de vida 9",ancora:"Eu fiz isso acontecer, o primeiro pensamento científico.",mat:"Chocalho leve",tempo:"10 min",local:"No tapete",dif:"Fácil",passos:["Amarre um chocalho leve ao pulso do bebê.","Observe o momento em que ele percebe o som.","Aguarde os movimentos intencionais do braço.","Tire e recoloque, veja se ele busca o som."],pq:"Aciona a motivação de agir sobre o mundo e perceber o próprio efeito.",tag:"Agência · Desenvolvimento Cognitivo"},
 {n:10,dom:"emocional",titulo:"Espelho de Expressões",faixa:"Semana de vida 10",ancora:"Você ensina emoções refletindo as dele.",mat:"Nenhum",tempo:"5 a 10 min",local:"Qualquer lugar",dif:"Fácil",passos:["Espere o bebê fazer uma expressão facial.","Imite exatamente a mesma expressão.","Aguarde a reação, ele vai responder.","Varie: surpresa, alegria, boca aberta."],pq:"Acelera o reconhecimento das emoções pela imitação facial.",tag:"Neurônios-Espelho · Mentalização"},
 {n:11,dom:"motor",titulo:"Colo que Caminha",faixa:"Semana de vida 11",ancora:"Colo que caminha estimula o corpo inteiro.",mat:"Sling ou wrap de pano",tempo:"1 a 3 h/dia",local:"Qualquer lugar",dif:"Médio",passos:["Posicione em posição fisiológica (joelhos acima do quadril).","Caminhe, abaixe, suba, varie o movimento.","Fale sobre o que estão vendo pelo caminho.","Verifique sempre as vias aéreas do bebê."],pq:"Trabalha equilíbrio, percepção do corpo e regulação ao mesmo tempo.",tag:"Sistema Vestibular · Regulação Autonômica"},
 {n:12,dom:"emocional",titulo:"Leitura de Sinais",faixa:"Semana de vida 12",ancora:"Ele fala. Você aprende a ouvir.",mat:"Atenção total",tempo:"Observação contínua",local:"Qualquer lugar",dif:"Médio",passos:["Desviar o olhar = precisa de uma pausa.","Curvar os dedinhos = irritação crescendo.","Esfregar os olhos = cansaço chegando.","Responda antes que ele precise chorar."],pq:"Fortalece a inteligência emocional pela leitura atenta dos sinais.",tag:"Sensibilidade Parental · Apego Seguro"}
];

/* ---- Fases 2 a 4 (Vol.1, 3 a 12m): prévia + gate de revisão ---- */
var LOCKED = [
 {id:1,nome:"Descoberta Sensorial",rng:"3 a 5 meses",
  learn:["Descobre as próprias mãos e a linha média","Sustenta a cabeça de barriga pra baixo","Responde ao sorriso e busca o seu rosto","Segue objetos e sons com os olhos"],
  pvT:"Mãos que se Encontram", pvA:"Antes de descobrir o mundo, ele precisa descobrir que tem mãos.", pvDom:"sensorial"},
 {id:2,nome:"Mãos e Espaço",rng:"6 a 8 meses",
  learn:["Senta com apoio e depois sozinho","Passa objetos de uma mão pra outra","Balbucia sílabas repetidas (ba-ba, da-da)","Entende que o objeto continua existindo ao sumir"],
  pvT:"Cadê? Achou!", pvA:"O mundo não some quando some da vista, e isso é uma descoberta enorme.", pvDom:"cognitivo"},
 {id:3,nome:"Primeiros Passos",rng:"9 a 12 meses",
  learn:["Engatinha e fica de pé com apoio","Faz o gesto de apontar e de dar tchau","Diz as primeiras palavras com intenção","Imita gestos e brinca de dar e receber"],
  pvT:"O Primeiro Tchau", pvA:"Um gesto pequeno que diz: eu entendo o mundo e quero conversar com ele.", pvDom:"linguagem"}
];

var DOM_LABEL_ALL = Object.assign({}, DOM, {sensorial:"Sensorial", musical:"Musical"});

/* ---------------------- utilidades seguras ---------------------- */
var STORE_KEY = "vinkli_primeiro_ano_v1";
function loadState(){
  try{ var raw = localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw) : {done:{}}; }
  catch(e){ return {done:{}}; }
}
function saveState(s){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }catch(e){} }
var state = loadState();
if(!state.done) state.done = {};

/* cria elementos via DOM (sem innerHTML de dados) para evitar qualquer injeção */
function el(tag, cls, txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
function icon(kind){
  var svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 24 24"); svg.setAttribute("fill","none");
  var p=document.createElementNS("http://www.w3.org/2000/svg","path");
  var paths={clock:"M12 7v5l3 2",pin:"M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z",bolt:"M13 2 4 14h6l-1 8 9-12h-6z"};
  if(kind==="clock"){var c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("cx","12");c.setAttribute("cy","12");c.setAttribute("r","9");svg.appendChild(c);}
  if(kind==="pin"){var c2=document.createElementNS("http://www.w3.org/2000/svg","circle");c2.setAttribute("cx","12");c2.setAttribute("cy","10");c2.setAttribute("r","2.4");svg.appendChild(c2);}
  p.setAttribute("d",paths[kind]); svg.appendChild(p); return svg;
}

/* ---------------------- render da grade de semanas ---------------------- */
function renderGrid(){
  var grid=document.getElementById("grid0"); grid.textContent="";
  CARDS.forEach(function(c){
    var btn=el("button","week");
    btn.setAttribute("type","button");
    btn.setAttribute("aria-label","Semana "+c.n+": "+c.titulo);
    if(state.done[c.n]) btn.classList.add("is-done");
    btn.appendChild(el("span","wk","Semana "+c.n));
    btn.appendChild(el("span","wt",c.titulo));
    var pill=el("span","wpill p-"+c.dom, DOM[c.dom]); btn.appendChild(pill);
    var chk=el("span","done"); var s=document.createElementNS("http://www.w3.org/2000/svg","svg");
    s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");
    var pp=document.createElementNS("http://www.w3.org/2000/svg","path");pp.setAttribute("d","M5 12l5 5L20 6");pp.setAttribute("stroke","currentColor");
    s.appendChild(pp);chk.appendChild(s);btn.appendChild(chk);
    btn.addEventListener("click",function(){ openModal(c); });
    grid.appendChild(btn);
  });
  updateProgress();
}

/* ---------------------- painéis bloqueados ---------------------- */
function renderLocked(){
  LOCKED.forEach(function(L){
    var panel=document.getElementById("panel-"+L.id); panel.textContent="";
    var box=el("div","locked-wrap");
    var badge=el("span","badge-soon"); badge.appendChild(document.createTextNode("🔒 Em revisão final com a Dra. Letícia"));
    box.appendChild(badge);
    var intro=el("div","phase-intro");
    intro.appendChild(el("h3",null,L.nome));
    intro.appendChild(el("span","rng",L.rng));
    box.appendChild(intro);
    box.appendChild(el("h4",null,"O que o seu bebê está aprendendo nesta fase"));
    var ul=el("ul","learn");
    L.learn.forEach(function(t){ ul.appendChild(el("li",null,t)); });
    box.appendChild(ul);
    var pv=el("div","preview-card");
    pv.appendChild(el("div","pv-lbl","Prévia de um card desta fase"));
    pv.appendChild(el("div","pv-t",L.pvT));
    pv.appendChild(el("div","pv-a","“"+L.pvA+"”"));
    box.appendChild(pv);
    var cta=el("a","btn btn-primary","Me avise quando esta fase abrir");
    cta.style.marginTop="22px";
    cta.href="https://vinkli.com.br";
    cta.target="_blank"; cta.rel="noopener noreferrer";
    box.appendChild(cta);
    panel.appendChild(box);
  });
}

/* ---------------------- progresso (execution-only) ---------------------- */
function updateProgress(){
  var total=CARDS.length, done=0;
  CARDS.forEach(function(c){ if(state.done[c.n]) done++; });
  var pct=Math.round(done/total*100);
  var ring=document.getElementById("ring");
  ring.style.setProperty("--p",pct);
  document.getElementById("ringTxt").textContent=pct+"%";
  document.getElementById("progSub").textContent=done+" de "+total+" atividades feitas nesta fase";
  var title=document.getElementById("progTitle");
  if(done===0) title.textContent="Comece pela Semana 1";
  else if(done===total) title.textContent="Você fez o primeiro trimestre inteiro 💛";
  else title.textContent="Continue de onde parou";

  /* streak simples: nº de semanas consecutivas feitas a partir da 1 */
  var streak=0;
  for(var i=1;i<=total;i++){ if(state.done[i]) streak++; else break; }
  var sEl=document.getElementById("streak");
  if(streak>=2){ sEl.hidden=false; document.getElementById("streakN").textContent=streak; }
  else sEl.hidden=true;
  // reflete nos tiles
  CARDS.forEach(function(c){
    var tiles=document.querySelectorAll('#grid0 .week');
    if(tiles[c.n-1]){ tiles[c.n-1].classList.toggle("is-done",!!state.done[c.n]); }
  });
}

/* ---------------------- modal + flip ---------------------- */
var modal=document.getElementById("modal");
var modalFlip=document.getElementById("modalFlip");
var doneBtn=document.getElementById("doneBtn");
var lastFocused=null;
var currentCard=null;

function buildFace(c,isBack){
  var face=el("div","face "+(isBack?"back":"front"));
  if(!isBack){
    var top=el("div","c-top");
    top.appendChild(el("span","pill p-"+c.dom, DOM[c.dom]));
    top.appendChild(el("span","c-num","Semana "+c.n));
    face.appendChild(top);
    var mid=el("div");
    mid.appendChild(el("div","c-faixa",c.faixa));
    mid.appendChild(el("div","c-titulo",c.titulo));
    mid.appendChild(el("div","c-ancora","“"+c.ancora+"”"));
    face.appendChild(mid);
    var meta=el("div","c-meta");
    [["clock",c.tempo],["pin",c.local],["bolt",c.dif]].forEach(function(m){
      var mi=el("div","mi"); mi.appendChild(icon(m[0])); mi.appendChild(document.createTextNode(m[1])); meta.appendChild(mi);
    });
    face.appendChild(meta);
  }else{
    var head=el("div");
    head.appendChild(el("div","c-titulo",c.titulo));
    var mat=el("div","c-mat"); var b=el("b",null,"Materiais: "); mat.appendChild(b); mat.appendChild(document.createTextNode(c.mat));
    head.appendChild(mat); face.appendChild(head);
    var ps=el("div","passos");
    c.passos.forEach(function(p,i){ var row=el("div","ps"); row.appendChild(el("b",null,(i+1)+".")); row.appendChild(el("span",null,p)); ps.appendChild(row); });
    face.appendChild(ps);
    var pq=el("div","c-pq"); pq.appendChild(el("b",null,"Por que funciona")); pq.appendChild(document.createTextNode(c.pq));
    face.appendChild(pq);
    face.appendChild(el("div","c-tag",c.tag));
  }
  return face;
}

function openModal(c){
  currentCard=c;
  modalFlip.classList.remove("flipped");
  modalFlip.textContent="";
  modalFlip.appendChild(buildFace(c,false));
  modalFlip.appendChild(buildFace(c,true));
  var isDone=!!state.done[c.n];
  doneBtn.setAttribute("aria-pressed",isDone?"true":"false");
  doneBtn.textContent=isDone?"Feito ✓ (toque pra desmarcar)":"Fizemos essa semana ✓";
  lastFocused=document.activeElement;
  modal.hidden=false; modal.classList.add("open");
  document.body.style.overflow="hidden";
  document.getElementById("modalClose").focus();
}
function closeModal(){
  modal.classList.remove("open"); modal.hidden=true;
  document.body.style.overflow="";
  if(lastFocused) lastFocused.focus();
}
modalFlip.addEventListener("click",function(){ this.classList.toggle("flipped"); });
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",function(e){ if(e.target===modal) closeModal(); });
document.addEventListener("keydown",function(e){
  if(!modal.classList.contains("open")) return;
  if(e.key==="Escape"){ closeModal(); return; }
  if(e.key==="Tab"){
    var f=Array.prototype.filter.call(modal.querySelectorAll('a[href], button:not([disabled])'), function(el){ return el.offsetParent!==null; });
    if(!f.length) return;
    var first=f[0], last=f[f.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});

doneBtn.addEventListener("click",function(){
  if(!currentCard) return;
  var n=currentCard.n;
  if(state.done[n]){ delete state.done[n]; } else { state.done[n]=true; }
  saveState(state);
  var isDone=!!state.done[n];
  doneBtn.setAttribute("aria-pressed",isDone?"true":"false");
  doneBtn.textContent=isDone?"Feito ✓ (toque pra desmarcar)":"Fizemos essa semana ✓";
  updateProgress();
});

/* ---------------------- tabs ---------------------- */
var tabs=document.querySelectorAll('.tab');
tabs.forEach(function(tab,idx){
  tab.addEventListener("click",function(){
    tabs.forEach(function(t){ t.setAttribute("aria-selected","false"); });
    tab.setAttribute("aria-selected","true");
    document.querySelectorAll(".panel").forEach(function(p){ p.classList.remove("active"); });
    document.getElementById("panel-"+idx).classList.add("active");
  });
  tab.addEventListener("keydown",function(e){
    var i=null;
    if(e.key==="ArrowRight") i=(idx+1)%tabs.length;
    if(e.key==="ArrowLeft") i=(idx-1+tabs.length)%tabs.length;
    if(i!=null){ e.preventDefault(); tabs[i].focus(); tabs[i].click(); }
  });
});

/* ---------------------- hero flip ---------------------- */
var heroFlip=document.getElementById("heroFlip");
heroFlip.addEventListener("click",function(){
  this.classList.toggle("flipped");
  document.getElementById("heroHint").textContent=this.classList.contains("flipped")?"toque pra voltar":"toque no cartão pra virar";
});

/* ---------------------- init ---------------------- */
renderGrid();
renderLocked();
})();
