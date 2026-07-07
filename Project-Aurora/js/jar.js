/* ============================================================
   PROJECT AURORA — LOVE JAR (Chapter 8 controller)
   Purpose: A jar of notes drawn one at a time, never repeating
   until every note has been drawn. Confetti fires at milestone
   draws (every 10). State persisted via storage.js.
   Depends on: helpers.js, storage.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var S = window.Aurora.storage;
  var A = window.Aurora.animation;

  var DRAWN_KEY = 'jar:drawn';
  var notes = [];

  function fallbackNotes() {
    var arr = [];
    for (var i = 1; i <= 30; i++) {
      arr.push('A little love note #' + i + ', waiting inside the jar.');
    }
    return arr;
  }

  function render(container, total, drawnCount) {
    container.innerHTML =
      '<div class="chapter-inner chapter-inner--narrow jar-wrap">' +
        '<p class="eyebrow">Chapter Eight</p>' +
        '<h2>Love Jar</h2>' +
        '<svg class="jar-svg" viewBox="0 0 100 130" fill="none">' +
          '<path class="jar-glass" d="M30 20 L30 10 Q30 4 36 4 L64 4 Q70 4 70 10 L70 20 Q90 30 90 60 L90 110 Q90 126 74 126 L26 126 Q10 126 10 110 L10 60 Q10 30 30 20 Z" />' +
        '</svg>' +
        '<p class="jar-count" id="jar-count">' + drawnCount + ' / ' + total + ' notes drawn</p>' +
        '<button class="btn jar-draw-btn" id="jar-draw-btn">Draw a Note</button>' +
        '<button class="btn" id="jar-reset-btn">Reset Jar</button>' +
      '</div>' +
      '<div class="jar-note-modal" id="jar-note-modal">' +
        '<div class="jar-note-paper" id="jar-note-paper"></div>' +
      '</div>';
  }

  function drawNote(container) {
    var drawn = S.get(DRAWN_KEY, []);
    var remaining = notes
      .map(function (_, i) { return i; })
      .filter(function (i) { return drawn.indexOf(i) === -1; });

    if (!remaining.length) {
      S.set(DRAWN_KEY, []);
      remaining = notes.map(function (_, i) { return i; });
    }

    var pickIndex = H.pickRandom(remaining);
    var updatedDrawn = drawn.concat([pickIndex]);
    S.set(DRAWN_KEY, updatedDrawn);

    var modal = H.qs('#jar-note-modal', container);
    var paper = H.qs('#jar-note-paper', container);
    paper.textContent = notes[pickIndex];
    modal.classList.add('is-open');

    H.qs('#jar-count', container).textContent = updatedDrawn.length + ' / ' + notes.length + ' notes drawn';

    if (updatedDrawn.length % 10 === 0) {
      A.confettiBurst(document.body, 60);
    }
  }

  function wireEvents(container) {
    H.on(H.qs('#jar-draw-btn', container), 'click', function () {
      drawNote(container);
    });
    H.on(H.qs('#jar-reset-btn', container), 'click', function () {
      S.set(DRAWN_KEY, []);
      H.qs('#jar-count', container).textContent = '0 / ' + notes.length + ' notes drawn';
    });
    H.on(H.qs('#jar-note-modal', container), 'click', function (e) {
      if (e.target.id === 'jar-note-modal') e.target.classList.remove('is-open');
    });
  }

  function init() {
    var container = H.qs('#chapter-jar');
    if (!container) return;

    H.loadJSON('data/reasons.json')
      .then(function (data) {
        notes = (data && data.jarNotes) || fallbackNotes();
        start(container);
      })
      .catch(function () {
        notes = fallbackNotes();
        start(container);
      });
  }

  function start(container) {
    var drawnCount = S.get(DRAWN_KEY, []).length;
    render(container, notes.length, drawnCount);
    wireEvents(container);
    H.reveal(container);
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.jar = { init: init };
})();
