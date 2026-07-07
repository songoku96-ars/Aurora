/* ============================================================
   PROJECT AURORA — ANIMATION
   Purpose: Reusable animation primitives — scroll reveal,
   typewriter effect, number counters, confetti bursts.
   Depends on: helpers.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  function observeReveal(selector, options) {
    var els = H.qsa(selector);
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(H.reveal);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          H.reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, Object.assign({ threshold: 0.2 }, options));
    els.forEach(function (el) {
      observer.observe(el);
    });
    return observer;
  }

  function typewriter(el, text, opts) {
    opts = opts || {};
    var speed = opts.speed || 34;
    var onDone = opts.onDone || function () {};
    var onProgress = opts.onProgress || function () {};
    var i = 0;
    el.textContent = '';
    var cursor = document.createElement('span');
    cursor.className = 'letter-cursor';
    cursor.textContent = '\u00A0';

    function tick() {
      if (i >= text.length) {
        cursor.remove();
        onDone();
        return;
      }
      el.textContent += text.charAt(i);
      el.appendChild(cursor);
      i++;
      onProgress(i / text.length);
      var char = text.charAt(i - 1);
      var pause = /[.,!?]/.test(char) ? speed * 8 : speed;
      setTimeout(tick, H.prefersReducedMotion() ? 0 : pause);
    }

    if (H.prefersReducedMotion()) {
      el.textContent = text;
      onDone();
      return;
    }
    tick();
  }

  function countUp(el, to, duration) {
    var start = 0;
    var startTime = null;
    duration = duration || 1200;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      el.textContent = Math.floor(H.lerp(start, to, progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = to;
      }
    }
    requestAnimationFrame(step);
  }

  function confettiBurst(container, count) {
    if (H.prefersReducedMotion()) return;
    count = count || 40;
    var colors = ['#e8a3b8', '#d9b978', '#b8a9d9', '#f7f3ee'];
    for (var i = 0; i < count; i++) {
      var piece = document.createElement('div');
      piece.className = 'jar-confetti-piece';
      piece.style.left = H.randomBetween(5, 95) + 'vw';
      piece.style.background = H.pickRandom(colors);
      piece.style.animationDelay = H.randomBetween(0, 0.6) + 's';
      piece.style.transform = 'rotate(' + H.randomInt(0, 360) + 'deg)';
      (container || document.body).appendChild(piece);
      (function (p) {
        setTimeout(function () {
          p.remove();
        }, 3200);
      })(piece);
    }
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.animation = {
    observeReveal: observeReveal,
    typewriter: typewriter,
    countUp: countUp,
    confettiBurst: confettiBurst
  };
})();
