# The Nexus Report (nexusreport.org)

Static website for **The Nexus Report**, hosted by Evan and Ammar on GitHub Pages.

## Automatic YouTube & Substack Sync

This repo includes a GitHub Action (`.github/workflows/sync-content.yml`) that checks YouTube and Substack every hour (or manually from the **Actions** tab) and automatically updates `data/site-data.js` and rebuilds `nexusreport.org`.

To turn it on, edit `data/sources.json`:

```json
{
  "youtubeChannelId": "UCxxxxxxxxxxxxxxxxxxxxxx",
  "substackFeedUrl": "https://yourname.substack.com/feed",
  "maxDispatches": 12,
  "maxVideos": 9,
  "maxHeadlines": 6
}
```

- Leave either field as `null` until that channel is ready.
- Your `config` (logo, social links) and `events` in `data/site-data.js` are preserved across syncs.

## Manual Edits (Logo, Social Links, Events)

Edit `data/site-data.js`:

1. **Logo:** Save your logo under `assets/` (e.g. `assets/logo.png`) and set `config.logoUrl: "/assets/logo.png"`.
2. **Social links:** Update `config.substackUrl`, `config.youtubeUrl`, and `config.socials`.
3. **Events:** Update the `events` array (`month`, `day`, `location`, `title`, `details`, `url`) and push to `main`.
