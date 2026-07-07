/* ============================================================
   PROJECT AURORA — FUTURE (Chapter 14 controller)
   Purpose: Renders shared dreams/future plans as a simple,
   elegant reveal list.
   Depends on: helpers.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var A = window.Aurora.animation;

  var sampleFuture = [
    { title: 'A home that feels like us', body: 'Somewhere quiet, full of little things that remind us of this year.' },
    { title: 'More adventures', body: 'New cities, new stories, always together.' },
    { title: 'Growing old, slowly', body: 'Still choosing each other, decades from now.' }
  ];

  function render(container, items) {
    var html = '<div class="chapter-inner chapter-inner--narrow">' +
      '<p class="eyebrow">Chapter Fourteen</p><h2>Our Future</h2>' +
      '<div class="future-list" id="future-list">';
    items.forEach(function (item) {
      html += '<div class="future-item">' +
        '<p class="future-item-title">' + item.title + '</p>' +
        '<p>' + item.body + '</p>' +
      '</div>';
    });
    html += '</div></div>';
    container.innerHTML = html;
  }

  function init() {
    var container = H.qs('#chapter-future');
    if (!container) return;

    H.loadJSON('data/timeline.json')
      .then(function (data) {
        var items = (data && data.future) || sampleFuture;
        render(container, items);
        H.reveal(container);
        A.observeReveal('#chapter-future .future-item');
      })
      .catch(function () {
        render(container, sampleFuture);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.future = { init: init };
})();
