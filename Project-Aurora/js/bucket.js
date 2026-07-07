/* ============================================================
   PROJECT AURORA — BUCKET LIST (Chapter 10 controller)
   Purpose: Renders a shared bucket list with a progress bar;
   completion state persisted via storage.js.
   Depends on: helpers.js, storage.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var S = window.Aurora.storage;

  var DONE_KEY = 'bucket:done';

  var sampleList = [
    'Watch the sunrise together',
    'Take a spontaneous road trip',
    'Learn a recipe together and cook it as a team',
    'Write each other a letter to open in 10 years',
    'Go somewhere neither of us has been before'
  ];

  function render(container, items) {
    var doneIds = S.get(DONE_KEY, []);
    var pct = Math.round((doneIds.length / items.length) * 100) || 0;

    var html = '<div class="chapter-inner chapter-inner--narrow">' +
      '<p class="eyebrow">Chapter Ten</p><h2>Bucket List</h2>' +
      '<div class="bucket-progress-wrap"><div class="bucket-progress-track">' +
        '<div class="bucket-progress-fill" id="bucket-progress-fill" style="width:' + pct + '%"></div>' +
      '</div></div>' +
      '<div class="bucket-list" id="bucket-list">';
    items.forEach(function (item, i) {
      var done = doneIds.indexOf(i) !== -1;
      html += '<div class="bucket-item' + (done ? ' is-done' : '') + '" data-index="' + i + '">' +
        '<span class="bucket-checkbox"></span>' +
        '<span class="bucket-label">' + item + '</span>' +
      '</div>';
    });
    html += '</div></div>';
    container.innerHTML = html;
  }

  function wireEvents(container, items) {
    var fill = H.qs('#bucket-progress-fill', container);
    H.qsa('.bucket-item', container).forEach(function (row) {
      H.on(row, 'click', function () {
        var index = Number(row.getAttribute('data-index'));
        var done = S.get(DONE_KEY, []);
        if (row.classList.contains('is-done')) {
          done = done.filter(function (d) { return d !== index; });
          row.classList.remove('is-done');
        } else {
          done.push(index);
          row.classList.add('is-done');
        }
        S.set(DONE_KEY, done);
        fill.style.width = Math.round((done.length / items.length) * 100) + '%';
      });
    });
  }

  function init() {
    var container = H.qs('#chapter-bucket');
    if (!container) return;

    H.loadJSON('data/timeline.json')
      .then(function (data) {
        var items = (data && data.bucketList) || sampleList;
        render(container, items);
        wireEvents(container, items);
        H.reveal(container);
      })
      .catch(function () {
        render(container, sampleList);
        wireEvents(container, sampleList);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.bucket = { init: init };
})();
