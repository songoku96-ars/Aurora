/* ============================================================
   PROJECT AURORA — LOVE LETTER (Chapter 3 controller)
   Purpose: Loads data/letters.json's "main" letter, unfolds the
   paper, and types it out with a natural typewriter cadence.
   Depends on: helpers.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var A = window.Aurora.animation;

  function render(container, letter) {
    container.innerHTML =
      '<div class="chapter-inner chapter-inner--narrow">' +
        '<p class="eyebrow">Chapter Three</p>' +
        '<div class="letter-paper">' +
          '<p class="letter-text" id="letter-text"></p>' +
          '<p class="letter-signature" id="letter-signature">' + (letter.signature || 'Forever yours') + '</p>' +
        '</div>' +
        '<div class="letter-progress"><div class="letter-progress-bar" id="letter-progress-bar"></div></div>' +
      '</div>';
  }

  function init() {
    var container = H.qs('#chapter-letter');
    if (!container) return;

    var fallback = {
      signature: 'Forever yours',
      body: 'If you are reading this, it means this little world finally exists.\n\nEvery line of code here was written the way I think about you: patiently, carefully, and with a lot of love hidden in the details.\n\nThank you for being my favorite place.'
    };

    H.loadJSON('data/letters.json')
      .then(function (data) {
        var main = (data && data.main) || fallback;
        start(container, main);
      })
      .catch(function () {
        start(container, fallback);
      });
  }

  function start(container, letter) {
    render(container, letter);
    H.reveal(container);

    var textEl = H.qs('#letter-text', container);
    var signatureEl = H.qs('#letter-signature', container);
    var progressBar = H.qs('#letter-progress-bar', container);

    setTimeout(function () {
      A.typewriter(textEl, letter.body, {
        speed: 28,
        onProgress: function (p) {
          progressBar.style.width = (p * 100) + '%';
        },
        onDone: function () {
          signatureEl.classList.add('is-visible');
        }
      });
    }, 900);
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.letter = { init: init };
})();
