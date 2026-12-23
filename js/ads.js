/* Google Ads (gtag) — medição de conversão.
   Extraído para arquivo próprio para respeitar a CSP (script-src 'self');
   o carregador gtag.js vem de googletagmanager.com, liberado na CSP.
   Dispara "WhatsApp - clique" em qualquer link wa.me e "Ligar - clique"
   em qualquer link tel:. Nenhum dado pessoal é enviado aqui. */
(function(){
  "use strict";
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'AW-18623793220');

  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if(!a || !a.href) return;
    if(a.href.indexOf('wa.me/5531989947443') !== -1){
      gtag('event', 'conversion', {'send_to': 'AW-18623793220/uX-PCPuu1dIdEMSQwrBF'});
    } else if(a.href.indexOf('tel:') === 0){
      gtag('event', 'conversion', {'send_to': 'AW-18623793220/KBAdCP6u1dIdEMSQwrBF'});
    }
  });
})();
