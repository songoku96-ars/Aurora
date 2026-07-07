/* ============================================================
   PROJECT AURORA — TIMELINE (Chapter 5 controller)
   Purpose: Renders relationship milestones from
   data/timeline.json as an animated, expandable vertical list.
   Depends on: helpers.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var A = window.Aurora.animation;

  var sampleItems = [
    { date: 'The Beginning', title: 'The day we met', body: 'Every story needs a first page. This was ours.' },
    { date: 'Chapter Two', title: 'Our first date', body: 'Nervous laughter and a conversation that never really ended.' },
    { date: 'Today', title: 'Right now', body: 'Still choosing you, every single day.' }
  ];

  function renderTimeline(container, items) {
    var html = '<div class="chapter-inner chapter-inner--narrow">' +
      '<p class="eyebrow">Chapter Five</p>' +
      '<h2>Our Timeline</h2>' +
      '<div class="timeline-wrap"><div class="timeline-line"></div>';
    items.forEach(function (item, i) {
      html += '<div class="timeline-item" data-index="' + i + '">' +
        '<p class="timeline-date">' + item.date + '</p>' +
        '<h3 class="timeline-title">' + item.title + '</h3>' +
        '<div class="timeline-body"><p>' + item.body + '</p>' +
        (item.image ? '<img src="' + item.image + '" alt="' + item.title + '" loading="lazy" />' : '') +
        '</div></div>';
    });
    html += '</div></div>';
    container.innerHTML = html;
  }

  function wireExpand(container) {
    H.qsa('.timeline-item', container).forEach(function (item) {
      H.on(item, 'click', function () {
        var wasExpanded = item.classList.contains('is-expanded');
        H.qsa('.timeline-item', container).forEach(function (other) {
          other.classList.remove('is-expanded');
        });
        if (!wasExpanded) item.classList.add('is-expanded');
      });
    });
  }

  function init() {
    var container = H.qs('#chapter-timeline');
    if (!container) return;

    H.loadJSON('data/timeline.json')
      .then(function (data) {
        var items = (data && data.items) || sampleItems;
        renderTimeline(container, items);
        wireExpand(container);
        H.reveal(container);
        A.observeReveal('#chapter-timeline .timeline-item');
      })
      .catch(function () {
        renderTimeline(container, sampleItems);
        wireExpand(container);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.timeline = { init: init };
})();
