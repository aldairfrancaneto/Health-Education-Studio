/* Google Analytics do site, com aviso de cookies.
   O Analytics só é carregado depois que o visitante aceita.
   Para rever a escolha: abrir qualquer página com #cookies no fim do endereço. */
(function () {
  'use strict';
  var ID = 'G-WFNMK3K3MQ';
  var CHAVE = 'afn_cookies';

  // Não conta testes locais, cópias baixadas nem páginas abertas dentro de outra.
  if (location.hostname !== 'aldairfrancaneto.github.io' || window.top !== window.self) return;

  var memoria = null;
  function ler() { try { return localStorage.getItem(CHAVE) || memoria; } catch (e) { return memoria; } }
  function gravar(v) { memoria = v; try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  var ligado = false;
  function ligar() {
    window['ga-disable-' + ID] = false;
    if (ligado) return;
    ligado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function desligar() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var nome = c.split('=')[0].trim();
      if (nome.indexOf('_ga') !== 0) return;
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) {
        document.cookie = nome + '=;path=/;max-age=0' + d;
      });
    });
  }

  function aviso() {
    if (document.getElementById('afn-cookies')) return;
    var casa = document.createElement('div');
    casa.id = 'afn-cookies';
    casa.style.cssText = 'all:initial;position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;pointer-events:none';
    var raiz = casa.attachShadow({ mode: 'open' });
    raiz.innerHTML =
      '<style>' +
      '.c{pointer-events:auto;box-sizing:border-box;max-width:560px;margin:0 auto;padding:10px 12px;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;' +
      'background:#fff;color:#1e293b;border:2px solid #1e293b;border-radius:10px;font:14px/1.4 system-ui,sans-serif}' +
      'p{margin:0;flex:1 1 260px}div div{display:flex;gap:8px}' +
      'button{min-height:40px;padding:0 14px;border:2px solid #1e293b;border-radius:8px;background:#fff;color:#1e293b;font:600 14px system-ui,sans-serif;cursor:pointer}' +
      'button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}' +
      '@media print{.c{display:none}}' +
      '</style>' +
      '<div class="c" role="region" aria-label="Aviso de cookies">' +
      '<p>Este site usa cookies do Google Analytics apenas para contar as visitas. Você aceita?</p>' +
      '<div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div></div>';
    // O clique e o teclado no aviso não devem acionar o jogo que está atrás.
    ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown', 'keyup'].forEach(function (t) {
      casa.addEventListener(t, function (e) { e.stopPropagation(); });
    });
    raiz.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-v');
        gravar(v);
        casa.remove();
        if (v === 'sim') ligar(); else desligar();
      });
    });
    document.body.appendChild(casa);
  }

  function iniciar() {
    var v = ler();
    if (v === 'sim') ligar();
    if (v !== 'sim' && v !== 'nao' || location.hash === '#cookies') aviso();
  }
  window.addEventListener('hashchange', function () { if (location.hash === '#cookies') aviso(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
