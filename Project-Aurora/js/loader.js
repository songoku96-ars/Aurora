/* ============================================================
   PROJECT AURORA — LOADER (Chapter 1 controller)
   Purpose: Renders the loading experience, simulates progress,
   sequences the cinematic reveal (stars -> heart -> line),
   then hands off to hero.js via story.js.
   Depends on: helpers.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  function render(container) {
    container.innerHTML =
      '<div class="loader-inner">' +
        '<svg class="loader-heart" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M16 29S3 20.5 3 11.8C3 6.9 6.9 3 11.7 3c2.5 0 4.9 1.2 6.3 3.2C19.4 4.2 21.8 3 24.3 3 29.1 3 33 6.9 33 11.8 33 20.5 16 29 16 29z" fill="#e8a3b8"/>' +
        '</svg>' +
        '<p class="loader-line" id="loader-line">My favorite place has always been wherever you are.</p>' +
        '<div class="loader-progress"><div class="loader-progress-bar" id="loader-progress-bar"></div></div>' +
      '</div>';
  }

  function simulateProgress(bar, onComplete) {
    var progress = 0;
    var interval = setInterval(function () {
      progress += H.randomBetween(4, 12);
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        onComplete();
      }
      bar.style.width = progress + '%';
    }, 220);
  }

  function init(onFinished) {
    var container = H.qs('#chapter-loader');
    if (!container) return;
    render(container);

    var heart = H.qs('.loader-heart', container);
    var line = H.qs('#loader-line', container);
    var bar = H.qs('#loader-progress-bar', container);

    simulateProgress(bar, function () {
      setTimeout(function () {
        heart.classList.add('is-glowing');
      }, 200);

      setTimeout(function () {
        line.classList.add('is-visible');
      }, 900);

      setTimeout(function () {
        container.classList.add('is-leaving');
        setTimeout(function () {
          container.hidden = true;
          if (typeof onFinished === 'function') onFinished();
        }, 1400);
      }, 3200);
    });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.loader = { init: init };
})();
