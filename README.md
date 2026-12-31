# The Nexus Report (nexusreport.org)

Static website for **The Nexus Report**, hosted by Evan and Ammar on GitHub Pages.

## Updating Logo, Links, Videos, and Dispatches

Everything lives in `data/site-data.js`:

1. **Logo:** Save your logo under `assets/` (e.g. `assets/logo.png`) and set `config.logoUrl: "/assets/logo.png"`.
2. **YouTube, Substack, and social links:** Update `config.substackUrl`, `config.youtubeUrl`, and `config.socials`.
3. **Videos:** Replace the `null` entries in `videos` with real titles, dates, and 11-character `youtubeId` values (thumbnails load automatically from YouTube).
4. **Dispatches & Headlines:** Replace the `null` entries in `dispatches`, `topics`, and `headlines`, then push to `main`.
