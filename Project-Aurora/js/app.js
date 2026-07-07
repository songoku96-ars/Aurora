/* ============================================================
   PROJECT AURORA — APP ENTRY POINT
   Purpose: Boots the loader, then every chapter module in order.
   background.js self-initializes independently since it must
   render behind the loader from the very first frame.
   Depends on: every other module (loaded before this file in
   index.html).
   ============================================================ */

(function () {
  'use strict';

  function bootChapters() {
    var Aurora = window.Aurora;
    if (Aurora.hero) Aurora.hero.init(function () {
      if (Aurora.story) Aurora.story.goToChapter('chapter-letter');
      if (Aurora.letter) Aurora.letter.init();
    });
    if (Aurora.gallery) Aurora.gallery.init();
    if (Aurora.timeline) Aurora.timeline.init();
    if (Aurora.reasons) Aurora.reasons.init();
    if (Aurora.envelopes) Aurora.envelopes.init();
    if (Aurora.jar) Aurora.jar.init();
    if (Aurora.calendar) Aurora.calendar.init();
    if (Aurora.bucket) Aurora.bucket.init();
    if (Aurora.music) Aurora.music.init();
    if (Aurora.videos) Aurora.videos.init();
    if (Aurora.future) Aurora.future.init();
    if (Aurora.ending) Aurora.ending.init();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var Aurora = window.Aurora || {};
    if (Aurora.loader) {
      Aurora.loader.init(function () {
        var heroSection = document.getElementById('chapter-hero');
        if (heroSection) heroSection.hidden = false;
        bootChapters();
      });
    } else {
      bootChapters();
    }
  });
})();
