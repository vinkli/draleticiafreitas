/* Enxoval — filtro por categoria. Extraído do HTML para CSP script-src 'self'. */
(function(){
  "use strict";
  var buttons = document.querySelectorAll('.mbtn');
  var cats = document.querySelectorAll('.cat');
  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function(b){ b.classList.toggle('is-active', b===btn); });
      cats.forEach(function(c){
        c.classList.toggle('hidden', !(f==='all' || c.getAttribute('data-cat')===f));
      });
      window.scrollTo({top:0, behavior:'smooth'});
    });
  });
})();
