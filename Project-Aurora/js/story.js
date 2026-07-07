/* ============================================================
   PROJECT AURORA — STORY ORCHESTRATOR
   Purpose: Owns the ordered list of chapters and the transition
   logic between them (reveal next, scroll into view, hide
   previous when appropriate). Every chapter module only needs
   to expose an init() — story.js decides when it runs.
   Depends on: helpers.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  var CHAPTER_ORDER = [
    'chapter-hero',
    'chapter-letter',
    'chapter-gallery',
    'chapter-timeline',
    'chapter-reasons',
    'chapter-envelopes',
    'chapter-jar',
    'chapter-calendar',
    'chapter-bucket',
    'chapter-music',
    'chapter-videos',
    'chapter-future',
    'chapter-ending'
  ];

  var currentIndex = -1;

  function revealChapter(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    requestAnimationFrame(function () {
      el.scrollIntoView({ behavior: H.prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  function goToChapter(id) {
    var idx = CHAPTER_ORDER.indexOf(id);
    if (idx === -1) return;
    currentIndex = idx;
    revealChapter(id);
  }

  function next() {
    if (currentIndex + 1 < CHAPTER_ORDER.length) {
      goToChapter(CHAPTER_ORDER[currentIndex + 1]);
    }
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.story = {
    order: CHAPTER_ORDER,
    goToChapter: goToChapter,
    next: next
  };
})();
