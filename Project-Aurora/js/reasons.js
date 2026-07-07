/* ============================================================
   PROJECT AURORA — 100 REASONS (Chapter 6 controller)
   Purpose: Renders reason cards from data/reasons.json with
   flip animation, shuffle, search, and favorites (persisted via
   storage.js).
   Depends on: helpers.js, storage.js, animation.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var S = window.Aurora.storage;
  var A = window.Aurora.animation;

  var FAVORITES_KEY = 'reasons:favorites';
  var allReasons = [];

  function renderToolbar(container) {
    var toolbar = document.createElement('div');
    toolbar.className = 'reasons-toolbar';
    toolbar.innerHTML =
      '<input type="text" class="reasons-search" id="reasons-search" placeholder="Search a reason..." />' +
      '<button class="btn" id="reasons-shuffle-btn">Shuffle</button>' +
      '<button class="btn" id="reasons-favorites-btn">Show Favorites</button>';
    container.appendChild(toolbar);
  }

  function renderGrid(container, reasons) {
    var existingGrid = H.qs('#reasons-grid', container);
    if (existingGrid) existingGrid.remove();

    var grid = document.createElement('div');
    grid.className = 'reasons-grid';
    grid.id = 'reasons-grid';

    reasons.forEach(function (reason) {
      var card = document.createElement('div');
      card.className = 'reason-card';
      card.setAttribute('data-id', reason.id);
      var isFav = S.isInSet(FAVORITES_KEY, reason.id);
      card.innerHTML =
        '<div class="reason-card-inner">' +
          '<div class="reason-card-face">' +
            '<span class="reason-number">#' + reason.id + '</span>' +
            '<span class="reason-favorite' + (isFav ? ' is-favorited' : '') + '" data-id="' + reason.id + '">\u2665</span>' +
            '<p>Reason ' + reason.id + '</p>' +
          '</div>' +
          '<div class="reason-card-face reason-card-face--back"><p>' + reason.text + '</p></div>' +
        '</div>';
      grid.appendChild(card);
    });

    container.appendChild(grid);
    wireCardEvents(grid);
    A.observeReveal('#reasons-grid .reason-card');
  }

  function wireCardEvents(grid) {
    H.qsa('.reason-card', grid).forEach(function (card) {
      H.on(card, 'click', function (e) {
        if (e.target.classList.contains('reason-favorite')) return;
        card.classList.toggle('is-flipped');
      });
    });
    H.qsa('.reason-favorite', grid).forEach(function (star) {
      H.on(star, 'click', function (e) {
        e.stopPropagation();
        var id = Number(star.getAttribute('data-id'));
        if (S.isInSet(FAVORITES_KEY, id)) {
          S.removeFromSet(FAVORITES_KEY, id);
          star.classList.remove('is-favorited');
        } else {
          S.addToSet(FAVORITES_KEY, id);
          star.classList.add('is-favorited');
        }
      });
    });
  }

  function wireToolbar(container) {
    var searchInput = H.qs('#reasons-search', container);
    var shuffleBtn = H.qs('#reasons-shuffle-btn', container);
    var favBtn = H.qs('#reasons-favorites-btn', container);
    var showingFavorites = false;

    H.on(searchInput, 'input', H.debounce(function () {
      var q = searchInput.value.trim().toLowerCase();
      var filtered = allReasons.filter(function (r) {
        return r.text.toLowerCase().indexOf(q) !== -1;
      });
      renderGrid(container, filtered);
    }, 200));

    H.on(shuffleBtn, 'click', function () {
      renderGrid(container, H.shuffle(allReasons));
    });

    H.on(favBtn, 'click', function () {
      showingFavorites = !showingFavorites;
      favBtn.textContent = showingFavorites ? 'Show All' : 'Show Favorites';
      if (showingFavorites) {
        var favIds = S.get(FAVORITES_KEY, []);
        renderGrid(container, allReasons.filter(function (r) {
          return favIds.indexOf(r.id) !== -1;
        }));
      } else {
        renderGrid(container, allReasons);
      }
    });
  }

  function fallbackReasons() {
    var reasons = [];
    for (var i = 1; i <= 20; i++) {
      reasons.push({ id: i, text: 'Reason ' + i + ' is waiting to be written by you.' });
    }
    return reasons;
  }

  function init() {
    var container = H.qs('#chapter-reasons');
    if (!container) return;
    container.innerHTML = '<div class="chapter-inner"><p class="eyebrow">Chapter Six</p><h2>100 Reasons I Love You</h2></div>';
    var inner = H.qs('.chapter-inner', container);

    H.loadJSON('data/reasons.json')
      .then(function (data) {
        allReasons = (data && data.reasons) || fallbackReasons();
        renderToolbar(inner);
        renderGrid(inner, allReasons);
        wireToolbar(inner);
        H.reveal(container);
      })
      .catch(function () {
        allReasons = fallbackReasons();
        renderToolbar(inner);
        renderGrid(inner, allReasons);
        wireToolbar(inner);
        H.reveal(container);
      });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.reasons = { init: init };
})();
