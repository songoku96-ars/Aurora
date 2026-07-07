# Project Aurora — Our Story

A cinematic, offline love-letter website built with HTML5, CSS3, and vanilla JavaScript only.

## How to run
Just open `index.html` in a browser. For the JSON data files (`fetch()` calls in the JS)
to load correctly, serve the folder over a local server instead of opening the file directly, e.g.:

    python3 -m http.server 8080

Then visit http://localhost:8080 in your browser.

## Adding your own content
- **Photos**: drop files into `assets/images/` and update `data/gallery.json`.
- **Videos**: drop files into `assets/videos/` and update `data/gallery.json`.
- **Music**: drop an audio file into `assets/music/` named `our-song.mp3` (or update the path in `js/music.js`).
- **Love letter**: edit `data/letters.json` → `main.body`.
- **Open When letters**: edit `data/letters.json` → `openWhen`.
- **100 Reasons**: edit `data/reasons.json` → `reasons` (currently seeded with 20 — add up to 100).
- **Love Jar notes**: edit `data/reasons.json` → `jarNotes`.
- **Timeline / Bucket List / Future**: edit `data/timeline.json`.
- **365 Notes**: edit `data/notes365.json` → `notes` (currently seeded with 30 — extend to 365).

## Structure
Fixed per the project architecture — see `index.html` for the full file load order.

## Notes
This is a first complete pass across all 15 chapters. Personal photos, videos, and audio
are not included (add your own into `assets/`) and some content arrays are seeded with
sample placeholder text ready for you to personalize.
