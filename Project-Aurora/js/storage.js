/* ============================================================
   PROJECT AURORA — STORAGE
   Purpose: Safe, namespaced wrapper around localStorage so every
   chapter can persist state (favorites, jar draws, volume, notes
   read) without duplicating try/catch or key-naming logic.
   Depends on: helpers.js (namespace only, no hard dependency)
   ============================================================ */

(function () {
  'use strict';

  var NAMESPACE = 'aurora';
  var memoryFallback = {};
  var storageAvailable = testStorage();

  function testStorage() {
    try {
      var testKey = '__aurora_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      return false;
    }
  }

  function buildKey(key) {
    return NAMESPACE + ':' + key;
  }

  function get(key, fallback) {
    var fullKey = buildKey(key);
    try {
      if (!storageAvailable) {
        return Object.prototype.hasOwnProperty.call(memoryFallback, fullKey)
          ? memoryFallback[fullKey]
          : fallback;
      }
      var raw = window.localStorage.getItem(fullKey);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function set(key, value) {
    var fullKey = buildKey(key);
    try {
      if (!storageAvailable) {
        memoryFallback[fullKey] = value;
        return true;
      }
      window.localStorage.setItem(fullKey, JSON.stringify(value));
      return true;
    } catch (err) {
      memoryFallback[fullKey] = value;
      return false;
    }
  }

  function remove(key) {
    var fullKey = buildKey(key);
    try {
      if (storageAvailable) {
        window.localStorage.removeItem(fullKey);
      }
      delete memoryFallback[fullKey];
      return true;
    } catch (err) {
      return false;
    }
  }

  function clearAll() {
    try {
      if (storageAvailable) {
        Object.keys(window.localStorage)
          .filter(function (k) {
            return k.indexOf(NAMESPACE + ':') === 0;
          })
          .forEach(function (k) {
            window.localStorage.removeItem(k);
          });
      }
      memoryFallback = {};
      return true;
    } catch (err) {
      return false;
    }
  }

  /* ---------- CONVENIENCE HELPERS FOR COMMON SHAPES ---------- */

  // Sets (e.g. favorited reason IDs, opened envelope IDs) stored as arrays
  function addToSet(key, value) {
    var current = get(key, []);
    if (current.indexOf(value) === -1) {
      current.push(value);
      set(key, current);
    }
    return current;
  }

  function removeFromSet(key, value) {
    var current = get(key, []);
    var next = current.filter(function (item) {
      return item !== value;
    });
    set(key, next);
    return next;
  }

  function isInSet(key, value) {
    return get(key, []).indexOf(value) !== -1;
  }

  /* ---------- PUBLIC API ---------- */
  window.Aurora = window.Aurora || {};
  window.Aurora.storage = {
    isAvailable: storageAvailable,
    get: get,
    set: set,
    remove: remove,
    clearAll: clearAll,
    addToSet: addToSet,
    removeFromSet: removeFromSet,
    isInSet: isInSet
  };
})();
