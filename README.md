# Nexus Report (nexusreport.org)

Static independent-media site for [nexusreport.org](https://nexusreport.org), hosted on GitHub Pages.

## Updating Social Links, Videos, and Dispatches

All site links and front-page content live in `data/site-data.js`:

1. **YouTube, Substack, and social links:** Edit `config.substackUrl`, `config.youtubeUrl`, and `config.socials` at the top of `data/site-data.js`.
2. **Adding a YouTube video:** Add an entry to `videos` with the 11-character `youtubeId` (for example, `youtubeId: "dQw4w9WgXcQ"`). The site automatically pulls the YouTube thumbnail and links directly to the video.
3. **Publishing a dispatch:** Add an entry to `dispatches` (with `slug`, `topic`, `title`, `summary`, `image`, and `body` paragraphs), optionally add a matching entry in `rss.xml`, and push to `main`.
