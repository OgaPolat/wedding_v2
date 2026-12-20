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

## Add the selected first-dance video
The V2 config is now wired to these relative asset paths:
- `assets/first-dance.mp4` — 1920×1080 H.264 MP4, 11.52 seconds.
- `assets/first-dance-poster.jpg` — poster frame extracted from the clip.

Copy both files into an `assets/` folder at the repository root. Until those files are present, the existing video fallback artwork will show. The same short clip is configured for the cinematic hero and the dedicated first-dance section. For production, consider hosting larger media on object storage rather than Git LFS or large Git blobs.

The selected clip is from Pexels by SuperEVG. Check the current Pexels licence/attribution guidance before public release.

## Personalize
Edit `config.js` to set names, date, RSVP deadline, locations, schedule, RSVP email and gallery items. The supplied couple/location values are demo content.

## RSVP
The static prototype validates the form and opens a prefilled email using `mailto:`. This does not store guest responses. A production RSVP system should use a server-side endpoint or Supabase with appropriate access controls; never put service-role keys in browser code.

## V1 boundary
V2 is independent. It does not modify V1, connect to V1's database, or deploy itself. Review and approve any future production deployment separately.
