/* ============================================================
   PROJECT AURORA — MEMORY GALLERY (Chapter 4 controller)
   Purpose: Renders photo memories from data/gallery.json into a
   grid and opens a cinematic lightbox on click.
   Depends on: helpers.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var A = window.Aurora.animation;

  var sampleItems = [
    { src: 'assets/images/memory-01.jpg', title: 'The day we met', date: '' },
    { src: 'assets/images/memory-02.jpg', title: 'Our first trip', date: '' },
    { src: 'assets/images/memory-03.jpg', title: 'That rainy afternoon', date: '' }
  ];

  function renderGrid(container, items) {
    var html = '<div class="chapter-inner">' +
      '<p class="eyebrow">Chapter Four</p>' +
      '<h2>Memory Gallery</h2>' +
      '<div class="gallery-grid" id="gallery-grid">';
    items.forEach(function (item, i) {
      html += '<figure class="gallery-item" data-index="' + i + '" tabindex="0">' +
        '<img src="' + item.src + '" alt="' + (item.title || 'Memory photo') + '" loading="lazy" />' +
        '<figcaption class="gallery-item-caption">' + (item.title || '') + '</figcaption>' +
      '</figure>';
    });
    html += '</div></div>' +
      '<div class="gallery-lightbox" id="gallery-lightbox">' +
        '<button class="gallery-lightbox-close" id="gallery-lightbox-close" aria-label="Close">&times;</button>' +
        '<figure class="gallery-lightbox-figure">' +
          '<img id="gallery-lightbox-img" src="" alt="" />' +
          '<figcaption id="gallery-lightbox-caption"></figcaption>' +
        '</figure>' +
      '</div>';
    container.innerHTML = html;
  }

  function wireLightbox(container, items) {
    var lightbox = H.qs('#gallery-lightbox', container);
    var imgEl = H.qs('#gallery-lightbox-img', container);
    var captionEl = H.qs('#gallery-lightbox-caption', container);
    var closeBtn = H.qs('#gallery-lightbox-close', container);

    H.qsa('.gallery-item', container).forEach(function (item) {
      H.on(item, 'click', function () {
        var index = Number(item.getAttribute('data-index'));
        var data = items[index];
        imgEl.src = data.src;
        imgEl.alt = data.title || '';
        captionEl.textContent = (data.title || '') + (data.date ? ' \u2014 ' + data.date : '');
        lightbox.classList.add('is-open');
      });
    });

    H.on(closeBtn, 'click', function () {
      lightbox.classList.remove('is-open');
    });
    H.on(lightbox, 'click', function (e) {
      if (e.target === lightbox) lightbox.classList.remove('is-open');
    });
    H.on(document, 'keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('is-open');
    });
  }

  function init() {
    var container = H.qs('#chapter-gallery');
    if (!container) return;

    H.loadJSON('data/gallery.json')
      .then(function (data) {
        var items = (data && data.items) || sampleItems;
        renderGrid(container, items);
        wireLightbox(container, items);
        H.reveal(container);
        A.observeReveal('#chapter-gallery .gallery-item');
      })
      .catch(function () {
        renderGrid(container, sampleItems);
        wireLightbox(container, sampleItems);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.gallery = { init: init };
})();
