/* ============================================================
   PROJECT AURORA — MUSIC ROOM (Chapter 11 controller)
   Purpose: Offline audio player with a lightweight Web Audio
   visualizer. Volume persisted via storage.js.
   Depends on: helpers.js, storage.js
   ============================================================ */

(function () {
  'use strict';
  var H = window.Aurora.helpers;
  var S = window.Aurora.storage;

  var VOLUME_KEY = 'music:volume';

  function render(container) {
    container.innerHTML =
      '<div class="chapter-inner chapter-inner--narrow">' +
        '<p class="eyebrow">Chapter Eleven</p><h2>Music Room</h2>' +
        '<div class="music-player">' +
          '<canvas class="music-visualizer" id="music-visualizer"></canvas>' +
          '<div class="music-controls">' +
            '<button class="music-play-btn" id="music-play-btn" aria-label="Play">\u25B6</button>' +
            '<div class="music-track-info">' +
              '<p class="music-track-title">Our Song</p>' +
              '<p class="music-track-artist" style="font-size:var(--fs-small);color:var(--color-text-muted)">Add your track to assets/music/</p>' +
            '</div>' +
            '<input type="range" class="music-volume" id="music-volume" min="0" max="1" step="0.01" />' +
          '</div>' +
        '</div>' +
        '<audio id="music-audio" src="assets/music/our-song.mp3" preload="none" loop></audio>' +
      '</div>';
  }

  function setupVisualizer(audio, canvas) {
    if (!window.AudioContext && !window.webkitAudioContext) return null;
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      var ctx = new AudioCtx();
      var source = ctx.createMediaElementSource(audio);
      var analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      var canvasCtx = canvas.getContext('2d');
      var bufferLength = analyser.frequencyBinCount;
      var dataArray = new Uint8Array(bufferLength);

      function draw() {
        requestAnimationFrame(draw);
        analyser.getByteFrequencyData(dataArray);
        canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
        var barWidth = canvas.width / bufferLength;
        for (var i = 0; i < bufferLength; i++) {
          var barHeight = (dataArray[i] / 255) * canvas.height;
          canvasCtx.fillStyle = 'rgba(232, 163, 184, 0.8)';
          canvasCtx.fillRect(i * barWidth, canvas.height - barHeight, barWidth - 2, barHeight);
        }
      }
      draw();
      return ctx;
    } catch (err) {
      return null;
    }
  }

  function init() {
    var container = H.qs('#chapter-music');
    if (!container) return;
    render(container);
    H.reveal(container);

    var audio = H.qs('#music-audio', container);
    var playBtn = H.qs('#music-play-btn', container);
    var volumeSlider = H.qs('#music-volume', container);
    var canvas = H.qs('#music-visualizer', container);
    canvas.width = 140;
    canvas.height = 60;

    var savedVolume = S.get(VOLUME_KEY, 0.6);
    audio.volume = savedVolume;
    volumeSlider.value = savedVolume;

    var audioCtxStarted = false;

    H.on(playBtn, 'click', function () {
      if (!audioCtxStarted) {
        setupVisualizer(audio, canvas);
        audioCtxStarted = true;
      }
      if (audio.paused) {
        audio.play().catch(function () {});
        playBtn.textContent = '\u23F8';
      } else {
        audio.pause();
        playBtn.textContent = '\u25B6';
      }
    });

    H.on(volumeSlider, 'input', function () {
      audio.volume = Number(volumeSlider.value);
      S.set(VOLUME_KEY, audio.volume);
    });
  }

  window.Aurora = window.Aurora || {};
  window.Aurora.music = { init: init };
})();
