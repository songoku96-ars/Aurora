/* ============================================================
   PROJECT AURORA — HELPERS
   Purpose: Shared, dependency-free utility functions used across
   every chapter module. No other file should be required for
   this one to run. Exposes everything under window.Aurora.helpers
   ============================================================ */

(function () {
  'use strict';

  /* ---------- DOM SHORTCUTS ---------- */
  function qs(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function on(target, event, handler, options) {
    if (!target) return function () {};
    target.addEventListener(event, handler, options || false);
    return function off() {
      target.removeEventListener(event, handler, options || false);
    };
  }

  function once(target, event, handler, options) {
    var opts = Object.assign({}, options, { once: true });
    return on(target, event, handler, opts);
  }

  /* ---------- TIMING CONTROL ---------- */
  function debounce(fn, wait) {
    var timeout;
    return function debounced() {
      var args = arguments;
      var ctx = this;
      clearTimeout(timeout);
      timeout = setTimeout(function () {
        fn.apply(ctx, args);
      }, wait);
    };
  }

  function throttle(fn, limit) {
    var inThrottle = false;
    return function throttled() {
      var args = arguments;
      var ctx = this;
      if (!inThrottle) {
        fn.apply(ctx, args);
        inThrottle = true;
        setTimeout(function () {
          inThrottle = false;
        }, limit);
      }
    };
  }

  function raf(fn) {
    return window.requestAnimationFrame(fn);
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  /* ---------- MATH / RANDOM ---------- */
  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function randomInt(min, max) {
    return Math.floor(randomBetween(min, max + 1));
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function lerp(start, end, t) {
    return start + (end - start) * t;
  }

  function mapRange(value, inMin, inMax, outMin, outMax) {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  }

  /* ---------- ARRAY UTILITIES ---------- */
  function shuffle(array) {
    var result = array.slice();
    for (var i = result.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = result[i];
      result[i] = result[j];
      result[j] = tmp;
    }
    return result;
  }

  function pickRandom(array) {
    return array[randomInt(0, array.length - 1)];
  }

  /* ---------- ENVIRONMENT CHECKS ---------- */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  function isTabVisible() {
    return document.visibilityState === 'visible';
  }

  /* ---------- DATA LOADING ---------- */
  function loadJSON(path) {
    return fetch(path).then(function (res) {
      if (!res.ok) {
        throw new Error('Aurora: failed to load ' + path);
      }
      return res.json();
    });
  }

  /* ---------- CLASS / STATE HELPERS ---------- */
  function reveal(el) {
    if (!el) return;
    el.hidden = false;
    requestAnimationFrame(function () {
      el.classList.add('is-visible');
    });
  }

  function hide(el) {
    if (!el) return;
    el.classList.remove('is-visible');
    el.hidden = true;
  }

  /* ---------- PUBLIC API ---------- */
  window.Aurora = window.Aurora || {};
  window.Aurora.helpers = {
    qs: qs,
    qsa: qsa,
    on: on,
    once: once,
    debounce: debounce,
    throttle: throttle,
    raf: raf,
    wait: wait,
    randomBetween: randomBetween,
    randomInt: randomInt,
    clamp: clamp,
    lerp: lerp,
    mapRange: mapRange,
    shuffle: shuffle,
    pickRandom: pickRandom,
    prefersReducedMotion: prefersReducedMotion,
    isTouchDevice: isTouchDevice,
    isTabVisible: isTabVisible,
    loadJSON: loadJSON,
    reveal: reveal,
    hide: hide
  };
})();
