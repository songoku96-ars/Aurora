/* ============================================================
   PROJECT AURORA — OPEN WHEN ENVELOPES (Chapter 7 controller)
   Purpose: Renders "Open When..." letters from data/letters.json
   as animated envelopes; opened state persisted via storage.js.
   Depends on: helpers.js, storage.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var S = window.Aurora.storage;

  var OPENED_KEY = 'envelopes:opened';

  var sampleLetters = [
    { id: 'sad', label: 'Open when you\u2019re sad', body: 'Take a breath. This feeling is not forever, and I am not going anywhere.' },
    { id: 'missing-me', label: 'Open when you miss me', body: 'Close your eyes. I promise I am thinking of you too, right now.' },
    { id: 'proud', label: 'Open when you need a reminder', body: 'I am so proud of you, today and every day.' }
  ];

  function renderGrid(container, letters) {
    var html = '<div class="chapter-inner"><p class="eyebrow">Chapter Seven</p><h2>Open When...</h2>' +
      '<div class="envelopes-grid" id="envelopes-grid">';
    letters.forEach(function (letter) {
      var opened = S.isInSet(OPENED_KEY, letter.id);
      html += '<div class="envelope' + (opened ? ' is-open' : '') + '" data-id="' + letter.id + '" tabindex="0">' +
        '<div class="envelope-flap"></div>' +
        '<span class="envelope-label">' + letter.label + '</span>' +
      '</div>';
    });
    html += '</div></div>' +
      '<div class="envelope-modal" id="envelope-modal">' +
        '<div class="envelope-modal-paper" id="envelope-modal-paper"></div>' +
      '</div>';
    container.innerHTML = html;
  }

  function wireEvents(container, letters) {
    var modal = H.qs('#envelope-modal', container);
    var modalPaper = H.qs('#envelope-modal-paper', container);

    H.qsa('.envelope', container).forEach(function (envelope) {
      H.on(envelope, 'click', function () {
        var id = envelope.getAttribute('data-id');
        var letter = letters.filter(function (l) { return l.id === id; })[0];
        if (!letter) return;
        envelope.classList.add('is-open');
        S.addToSet(OPENED_KEY, id);
        modalPaper.textContent = letter.body;
        modal.classList.add('is-open');
      });
    });

    H.on(modal, 'click', function (e) {
      if (e.target === modal) modal.classList.remove('is-open');
    });
  }

  function init() {
    var container = H.qs('#chapter-envelopes');
    if (!container) return;

    H.loadJSON('data/letters.json')
      .then(function (data) {
        var letters = (data && data.openWhen) || sampleLetters;
        renderGrid(container, letters);
        wireEvents(container, letters);
        H.reveal(container);
      })
      .catch(function () {
        renderGrid(container, sampleLetters);
        wireEvents(container, sampleLetters);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.envelopes = { init: init };
})();
