/* Home da Dra. Letícia Freitas — comportamento da página.
   Extraído do index.html para permitir CSP com script-src 'self' (sem 'unsafe-inline').
   Nenhum dado real é usado aqui; o endpoint pode ser trocado em teste local via
   window.__LEAD_ENDPOINT__ (mesma origem), sem alterar este arquivo. */
(function(){
  "use strict";

  // Alias do FormSubmit (o e-mail real de destino fica oculto por este token).
  // Em teste local, defina window.__LEAD_ENDPOINT__ para apontar a um mock na MESMA
  // origem (permitido por connect-src 'self'); produção usa o padrão. Resolvido no
  // momento do envio para facilitar o teste sem alterar o comportamento de produção.
  function leadEndpoint(){
    return (typeof window !== "undefined" && window.__LEAD_ENDPOINT__) ||
           "https://formsubmit.co/ajax/14d9d6aa25f73540fadc36d25115f512";
  }

  // Fallback de imagem sem handler inline (necessário com CSP script-src 'self').
  document.querySelectorAll('img[data-fallback-remove]').forEach(function(img){
    img.addEventListener('error', function(){ img.remove(); });
    if(img.complete && img.naturalWidth === 0){ img.remove(); }
  });

  var chips = document.querySelectorAll('.phase-chip');
  var mats  = document.querySelectorAll('.mat');
  var hint  = document.getElementById('phaseHint');
  var hints = {
    gestante:'Fase de montar o ninho: vamos comprar bem, sem exagero.',
    recem:   'As primeiras semanas: sono trocado, muito colo e algumas dúvidas. Tô aqui.',
    bebe:    'Descobertas, introdução alimentar, rotina de sono e muita brincadeira que também é estímulo.',
    crianca: 'Fase das infecções e febres, e das mil perguntas. Respira, tem roteiro.'
  };
  var activePhase = null;
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      var phase = chip.getAttribute('data-phase');
      if(activePhase === phase){
        activePhase = null;
        chips.forEach(function(c){c.classList.remove('is-active')});
        mats.forEach(function(m){m.classList.remove('is-dim')});
        hint.textContent = 'Toque numa fase para destacar os materiais certos.';
        return;
      }
      activePhase = phase;
      chips.forEach(function(c){c.classList.toggle('is-active', c===chip)});
      mats.forEach(function(m){
        var has = (m.getAttribute('data-phases')||'').indexOf(phase) > -1;
        m.classList.toggle('is-dim', !has);
      });
      hint.textContent = hints[phase] || '';
    });
  });

  var modal   = document.getElementById('modal');
  var formBox = document.getElementById('modalForm');
  var okBox   = document.getElementById('modalOk');
  var title   = document.getElementById('modalTitle');
  var desc    = document.getElementById('modalDesc');
  var okTitle = document.getElementById('okTitle');
  var okMsg   = document.getElementById('okMsg');
  var submitBtn = document.getElementById('submitLead');
  var currentMaterial = 'material';
  var lastFocused = null;
  function openModal(material){
    lastFocused = document.activeElement;
    currentMaterial = material;
    title.textContent = 'Receber: ' + material;
    desc.textContent  = 'Deixa seu contato que eu te mando ' + material.toLowerCase() + ' agora, sem custo.';
    formBox.style.display = 'block'; okBox.style.display = 'none'; okBox.classList.remove('err');
    submitBtn.disabled = false; submitBtn.textContent = 'Me enviar agora';
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
    setTimeout(function(){document.getElementById('nome').focus()}, 100);
  }
  function closeModal(){ modal.classList.remove('open'); document.body.style.overflow = ''; if(lastFocused && lastFocused.focus){ lastFocused.focus(); } }
  document.querySelectorAll('[data-open-modal]').forEach(function(btn){
    btn.addEventListener('click', function(){ openModal(btn.getAttribute('data-material') || 'material'); });
  });
  document.querySelectorAll('[data-close-modal]').forEach(function(el){ el.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape'){ closeModal(); return; }
    if(e.key==='Tab' && modal.classList.contains('open')){
      var f = Array.prototype.filter.call(
        modal.querySelectorAll('a[href], button:not([disabled]), input:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'),
        function(el){ return el.offsetParent !== null; }
      );
      if(!f.length) return;
      var first = f[0], last = f[f.length-1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });

  function showSuccess(nome){
    formBox.style.display='none'; okBox.classList.remove('err'); okBox.style.display='block';
    okBox.querySelector('.check').textContent='✓';
    okTitle.textContent='Prontinho! 💛';
    okMsg.textContent='Prontinho, ' + nome.split(' ')[0] + '! Já recebi seu contato e te mando o material. Enquanto isso, dá uma olhada nos outros aqui do site.';
  }
  function showError(){
    formBox.style.display='none'; okBox.classList.add('err'); okBox.style.display='block';
    okBox.querySelector('.check').textContent='✕';
    okTitle.textContent='Deu um probleminha no envio';
    okMsg.innerHTML='Não consegui registrar seu contato agora. Me chama no WhatsApp que eu te mando o material na hora 💛<br><br><a class="btn btn-primary" href="https://wa.me/5531989947443?text=Ol%C3%A1!%20Quero%20receber%20o%20material%20do%20site" target="_blank" rel="noopener">Falar no WhatsApp</a>';
  }
  submitBtn.addEventListener('click', function(){
    var nome=document.getElementById('nome').value.trim();
    var email=document.getElementById('email').value.trim();
    var whats=document.getElementById('whats').value.trim();
    var honey=document.getElementById('_honey').value;
    if(honey){ closeModal(); return; }
    if(!nome || !email || !whats){ alert('Preenche seu nome, e-mail e WhatsApp pra eu conseguir te enviar 💛'); return; }
    if(email.indexOf('@')<1){ alert('Confere seu e-mail, parece incompleto 💛'); return; }
    submitBtn.disabled=true; submitBtn.textContent='Enviando...';
    fetch(leadEndpoint(),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      // _honey tambem e enviado para engajar o honeypot do lado do servidor (FormSubmit),
      // alem da verificacao no cliente acima.
      body:JSON.stringify({Nome:nome,"E-mail":email,WhatsApp:whats,"Interesse":"Receber o "+currentMaterial.toLowerCase(),"Origem":location.href,_honey:honey,_subject:'Lead do site: Receber o '+currentMaterial.toLowerCase(),_template:'table'})})
    .then(function(r){ return r.json().then(function(j){return {ok:r.ok,j:j};}, function(){return {ok:r.ok,j:{}};}); })
    .then(function(res){ if(res.ok && String(res.j.success)!=='false'){ showSuccess(nome); } else { showError(); } })
    .catch(function(){ showError(); });
  });

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  } else { document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');}); }
})();
