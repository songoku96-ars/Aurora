/* ============================================================
   PROJECT AURORA — HERO (Chapter 2 controller)
   Purpose: Renders "Welcome Princess" and the entry point into
   the rest of the story via the "Begin Our Story" button.
   Depends on: helpers.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  function render(container) {
    container.innerHTML =
      '<div class="hero-inner">' +
        '<svg class="hero-heart-icon u-heartbeat" viewBox="0 0 32 32" fill="none">' +
          '<path d="M16 29S3 20.5 3 11.8C3 6.9 6.9 3 11.7 3c2.5 0 4.9 1.2 6.3 3.2C19.4 4.2 21.8 3 24.3 3 29.1 3 33 6.9 33 11.8 33 20.5 16 29 16 29z" fill="#e8a3b8"/>' +
        '</svg>' +
        '<p class="eyebrow">Welcome</p>' +
        '<h1 class="hero-title">Welcome, Princess \u2764\uFE0F</h1>' +
        '<p class="hero-subtitle">A story written for you, one chapter at a time.</p>' +
        '<button class="btn hero-cta" id="begin-story-btn">Begin Our Story</button>' +
      '</div>';
  }

  function init(onBegin) {
    var container = H.qs('#chapter-hero');
    if (!container) return;
    render(container);
    H.reveal(container);

    var beginBtn = H.qs('#begin-story-btn', container);
    H.on(beginBtn, 'click', function () {
      if (typeof onBegin === 'function') onBegin();
    });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.hero = { init: init };
})();
