/* ============================================================
   PROJECT AURORA — 365 NOTES (Chapter 9 controller)
   Purpose: Renders a 365-cell grid from data/notes365.json.
   Each day can be opened once unlocked (sequential unlock is
   optional — default here allows opening any day for a gift
   experience). Opened state persisted via storage.js.
   Depends on: helpers.js, storage.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var S = window.Aurora.storage;

  var OPENED_KEY = 'calendar:opened';

  function fallbackNotes(total) {
    var notes = [];
    for (var i = 1; i <= total; i++) {
      notes.push('Day ' + i + ': a small reason to smile today.');
    }
    return notes;
  }

  function render(container, notes) {
    var html = '<div class="chapter-inner"><p class="eyebrow">Chapter Nine</p><h2>365 Days of Notes</h2>' +
      '<div class="calendar-grid" id="calendar-grid">';
    notes.forEach(function (_, i) {
      var opened = S.isInSet(OPENED_KEY, i);
      html += '<div class="calendar-day' + (opened ? ' is-opened' : '') + '" data-index="' + i + '" tabindex="0"></div>';
    });
    html += '</div></div>' +
      '<div class="calendar-note-modal" id="calendar-note-modal">' +
        '<div class="calendar-note-paper" id="calendar-note-paper"></div>' +
      '</div>';
    container.innerHTML = html;
  }

  function wireEvents(container, notes) {
    var modal = H.qs('#calendar-note-modal', container);
    var paper = H.qs('#calendar-note-paper', container);

    H.qsa('.calendar-day', container).forEach(function (day) {
      H.on(day, 'click', function () {
        var index = Number(day.getAttribute('data-index'));
        day.classList.add('is-opened');
        S.addToSet(OPENED_KEY, index);
        paper.textContent = notes[index];
        modal.classList.add('is-open');
      });
    });

    H.on(modal, 'click', function (e) {
      if (e.target === modal) modal.classList.remove('is-open');
    });
  }

  function init() {
    var container = H.qs('#chapter-calendar');
    if (!container) return;

    H.loadJSON('data/notes365.json')
      .then(function (data) {
        var notes = (data && data.notes) || fallbackNotes(30);
        render(container, notes);
        wireEvents(container, notes);
        H.reveal(container);
      })
      .catch(function () {
        var notes = fallbackNotes(30);
        render(container, notes);
        wireEvents(container, notes);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.calendar = { init: init };
})();
