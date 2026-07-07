/* ============================================================
   PROJECT AURORA — VIDEOS (Chapter 12 controller)
   Purpose: Renders a video grid; clicking opens a modal player.
   Videos load from assets/videos/ — placeholders shown if
   files are not yet added by the user.
   Depends on: helpers.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  var sampleVideos = [
    { src: 'assets/videos/memory-01.mp4', poster: 'assets/images/memory-01.jpg', title: 'A little moment' },
    { src: 'assets/videos/memory-02.mp4', poster: 'assets/images/memory-02.jpg', title: 'Another one worth keeping' }
  ];

  function render(container, videos) {
    var html = '<div class="chapter-inner"><p class="eyebrow">Chapter Twelve</p><h2>Videos</h2>' +
      '<div class="videos-grid" id="videos-grid">';
    videos.forEach(function (v, i) {
      html += '<div class="video-card" data-index="' + i + '" tabindex="0">' +
        '<img src="' + v.poster + '" alt="' + v.title + '" loading="lazy" />' +
        '<div class="video-play-icon">\u25B6</div>' +
      '</div>';
    });
    html += '</div></div>' +
      '<div class="video-modal" id="video-modal">' +
        '<video id="video-modal-player" controls></video>' +
      '</div>';
    container.innerHTML = html;
  }

  function wireEvents(container, videos) {
    var modal = H.qs('#video-modal', container);
    var player = H.qs('#video-modal-player', container);

    H.qsa('.video-card', container).forEach(function (card) {
      H.on(card, 'click', function () {
        var index = Number(card.getAttribute('data-index'));
        player.src = videos[index].src;
        modal.classList.add('is-open');
        player.play().catch(function () {});
      });
    });

    H.on(modal, 'click', function (e) {
      if (e.target === modal) {
        player.pause();
        modal.classList.remove('is-open');
      }
    });
  }

  function init() {
    var container = H.qs('#chapter-videos');
    if (!container) return;

    H.loadJSON('data/gallery.json')
      .then(function (data) {
        var videos = (data && data.videos) || sampleVideos;
        render(container, videos);
        wireEvents(container, videos);
        H.reveal(container);
      })
      .catch(function () {
        render(container, sampleVideos);
        wireEvents(container, sampleVideos);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.videos = { init: init };
})();
