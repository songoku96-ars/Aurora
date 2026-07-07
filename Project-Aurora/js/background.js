/* ============================================================
   PROJECT AURORA — BACKGROUND ENGINE
   Purpose: The single living background shared by every
   chapter — stars, aurora, fireflies, shooting stars, cursor
   glow, parallax. Pauses when tab hidden, respects reduced
   motion, retina-aware.
   Depends on: helpers.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;

  var canvas = H.qs('#aurora-background');
  var glow = H.qs('#cursor-glow');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width, height;
  var stars = [];
  var fireflies = [];
  var shootingStars = [];
  var mouse = { x: 0, y: 0 };
  var running = true;
  var reducedMotion = H.prefersReducedMotion();

  var STAR_COUNT = 160;
  var FIREFLY_COUNT = 14;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeStars() {
    stars = [];
    for (var i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        radius: H.randomBetween(0.4, 1.6),
        baseAlpha: H.randomBetween(0.25, 1),
        twinkleSpeed: H.randomBetween(0.5, 2),
        phase: Math.random() * Math.PI * 2,
        depth: H.randomBetween(0.2, 1)
      });
    }
  }

  function makeFireflies() {
    fireflies = [];
    for (var i = 0; i < FIREFLY_COUNT; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: height * 0.5 + Math.random() * height * 0.5,
        vx: H.randomBetween(-0.15, 0.15),
        vy: H.randomBetween(-0.15, 0.15),
        radius: H.randomBetween(1, 2.4),
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function maybeSpawnShootingStar() {
    if (Math.random() < 0.0022 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * width * 0.6,
        y: Math.random() * height * 0.3,
        vx: H.randomBetween(6, 10),
        vy: H.randomBetween(3, 5),
        life: 0,
        maxLife: 40
      });
    }
  }

  function drawAurora(t) {
    var gradient = ctx.createLinearGradient(0, 0, 0, height);
    var shift = Math.sin(t * 0.00012) * 0.05;
    gradient.addColorStop(0, 'rgba(184, 169, 217, ' + (0.08 + shift) + ')');
    gradient.addColorStop(0.4, 'rgba(232, 163, 184, ' + (0.05 + shift) + ')');
    gradient.addColorStop(1, 'rgba(10, 14, 26, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height * 0.6);
  }

  function drawStars(t) {
    stars.forEach(function (s) {
      var parallaxX = (mouse.x - width / 2) * 0.01 * s.depth;
      var parallaxY = (mouse.y - height / 2) * 0.01 * s.depth;
      var twinkle = reducedMotion ? s.baseAlpha : (Math.sin(t * 0.001 * s.twinkleSpeed + s.phase) + 1) / 2;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(247, 243, 238, ' + (s.baseAlpha * (0.4 + twinkle * 0.6)) + ')';
      ctx.arc(s.x + parallaxX, s.y + parallaxY, s.radius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawFireflies(t) {
    fireflies.forEach(function (f) {
      f.x += f.vx;
      f.y += f.vy;
      if (f.x < 0 || f.x > width) f.vx *= -1;
      if (f.y < height * 0.4 || f.y > height) f.vy *= -1;
      var glowAmt = (Math.sin(t * 0.002 + f.phase) + 1) / 2;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(217, 185, 120, ' + (0.3 + glowAmt * 0.6) + ')';
      ctx.arc(f.x, f.y, f.radius + glowAmt, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawShootingStars() {
    shootingStars = shootingStars.filter(function (s) {
      return s.life < s.maxLife;
    });
    shootingStars.forEach(function (s) {
      s.x += s.vx;
      s.y += s.vy;
      s.life++;
      var alpha = 1 - s.life / s.maxLife;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(247, 243, 238, ' + alpha + ')';
      ctx.lineWidth = 1.5;
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 6, s.y - s.vy * 6);
      ctx.stroke();
    });
  }

  function frame(t) {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    drawAurora(t);
    drawStars(t);
    drawFireflies(t);
    maybeSpawnShootingStar();
    drawShootingStars();
    requestAnimationFrame(frame);
  }

  function updateGlow(e) {
    if (!glow) return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    glow.style.transform = 'translate(' + e.clientX + 'px, ' + e.clientY + 'px)';
  }

  function handleVisibility() {
    running = H.isTabVisible();
    if (running) requestAnimationFrame(frame);
  }

  H.on(window, 'resize', H.debounce(function () {
    resize();
    makeStars();
    makeFireflies();
  }, 200));

  H.on(window, 'mousemove', updateGlow);
  H.on(document, 'visibilitychange', handleVisibility);

  resize();
  makeStars();
  makeFireflies();
  requestAnimationFrame(frame);

  window.Aurora = window.Aurora || {};
  window.Aurora.background = {
    pause: function () { running = false; },
    resume: function () { running = true; requestAnimationFrame(frame); }
  };
})();
