/* ============================================================
   PROJECT AURORA — ENDING (Chapter 15 controller)
   Purpose: Closing cinematic line and a replay option that
   resets scroll back to the hero chapter.
   Depends on: helpers.js, story.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  function render(container) {
    container.innerHTML =
      '<div class="ending-inner">' +
        '<p class="ending-line" id="ending-line">I\u2019ll love you in every timeline.</p>' +
        '<button class="btn ending-replay-btn" id="ending-replay-btn">Read It Again</button>' +
        '<p class="ending-credits">Made with love, for you</p>' +
      '</div>';
  }

  function init() {
    var container = H.qs('#chapter-ending');
    if (!container) return;
    render(container);
    H.reveal(container);

    var line = H.qs('#ending-line', container);
    var replayBtn = H.qs('#ending-replay-btn', container);

    setTimeout(function () {
      line.classList.add('is-visible');
    }, 600);

    H.on(replayBtn, 'click', function () {
      if (window.Aurora.story) {
        window.Aurora.story.goToChapter('chapter-hero');
      }
    });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.ending = { init: init };
})();
