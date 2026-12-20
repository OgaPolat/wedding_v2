# Wedding V2

A cinematic, mobile-first wedding invitation built as a fresh successor to `OgaPolat/wedding`.

## V2 direction
- Full-bleed cinematic opening with a configurable background video.
- Dedicated first-dance video scene (the old illustrated SVG dancers are intentionally not reused).
- Editorial invitation sections: story, date/countdown, schedule, venues, gallery and RSVP.
- Responsive layouts designed for phones first, with a wide-screen presentation.
- Reduced-motion support, accessible controls, lazy-loaded gallery media and video fallbacks.
- All couple details and media URLs live in `config.js`.

## Run locally
This is a dependency-free static prototype:
1. Download or clone the repository.
2. Open `index.html` in a browser, or run a local static server (for example `python3 -m http.server 8000`).
3. Open `http://localhost:8000`.

## Add licensed video
Edit `config.js`:
- `heroVideo`: optional MP4/WebM URL for the opening background.
- `danceVideo`: optional MP4/WebM URL for the first-dance scene.
- `heroPoster` and `dancePoster`: poster images shown before playback and when video is unavailable.

Use footage you own or have permission to publish. Prefer a 1080p H.264 MP4 for broad compatibility; provide WebM as an optional alternative if available. Keep the first-dance clip short and naturally loopable. Avoid placing large raw videos in Git; use a proper media host or object storage for production.

The repository intentionally starts with empty video URLs rather than hotlinking unlicensed stock footage.

## Personalize
Edit `config.js` to set names, date, RSVP deadline, locations, schedule, RSVP email and gallery items. The supplied values are clearly marked demo content.

## RSVP
The static prototype validates the form and opens a prefilled email using `mailto:`. This does not store guest responses. A production RSVP system should use a server-side endpoint or Supabase with appropriate access controls; never put service-role keys in browser code.

## V1 boundary
V2 is independent. It does not modify V1, connect to V1's database, or deploy itself. Review and approve any future production deployment separately.
