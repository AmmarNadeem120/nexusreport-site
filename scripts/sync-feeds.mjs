import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SOURCES_PATH = path.join(ROOT, "data", "sources.json");
const SITE_DATA_PATH = path.join(ROOT, "data", "site-data.js");

export function decodeEntities(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

export function stripHtml(html) {
  return decodeEntities(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<\/?(p|div|br|li|h[1-6]|blockquote)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tagContent(xml, tagName) {
  const t = escapeRegExp(tagName);
  const re = new RegExp("<" + t + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + t + ">", "i");
  const m = xml.match(re);
  return m ? decodeEntities(m[1]).trim() : "";
}

function attrValue(xml, tagName, attrName) {
  const t = escapeRegExp(tagName);
  const a = escapeRegExp(attrName);
  const re = new RegExp("<" + t + "\\s[^>]*?" + a + '="([^"]+)"[^>]*>', "i");
  const m = xml.match(re);
  return m ? decodeEntities(m[1]).trim() : "";
}

export function formatDate(isoOrRfc) {
  const d = new Date(isoOrRfc);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}

export function slugify(text) {
  return String(text || "post")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72) || "post";
}

export function parseYouTubeFeed(xml, maxVideos = 9) {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  const videos = [];

  for (const entry of entries.slice(0, maxVideos)) {
    const youtubeId = tagContent(entry, "yt:videoId");
    const title = tagContent(entry, "title");
    const published = tagContent(entry, "published") || tagContent(entry, "updated");
    const link = attrValue(entry, "link", "href") || (youtubeId ? "https://www.youtube.com/watch?v=" + youtubeId : null);
    if (!youtubeId && !title) continue;

    videos.push({
      id: youtubeId || slugify(title),
      topic: "Video",
      title: title || null,
      date: formatDate(published),
      duration: "YouTube",
      youtubeId: youtubeId || null,
      url: link,
      thumbnail: youtubeId
        ? "https://i.ytimg.com/vi/" + youtubeId + "/hqdefault.jpg"
        : "/assets/images/placeholder-video.png"
    });
  }

  return videos;
}

export function parseSubstackFeed(xml, maxDispatches = 12) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  const dispatches = [];

  for (let i = 0; i < Math.min(items.length, maxDispatches); i++) {
    const item = items[i];
    const title = tagContent(item, "title");
    const link = tagContent(item, "link");
    const pubDate = tagContent(item, "pubDate");
    const author = tagContent(item, "dc:creator") || "Evan and Ammar";
    const category = tagContent(item, "category") || "Article";
    const rawDesc = tagContent(item, "description");
    const rawContent = tagContent(item, "content:encoded") || rawDesc;
    const enclosureUrl = attrValue(item, "enclosure", "url") || attrValue(item, "media:content", "url");

    const plainBody = stripHtml(rawContent);
    const paragraphs = plainBody
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const summaryText = stripHtml(rawDesc) || (paragraphs[0] || "");
    const summary = summaryText.length > 220 ? summaryText.slice(0, 217).trim() + "..." : summaryText;
    const words = plainBody ? plainBody.split(/\s+/).length : 0;
    const readMins = Math.max(1, Math.round(words / 220));

    dispatches.push({
      slug: slugify(title),
      featured: i === 0,
      topic: category,
      type: "Substack",
      date: formatDate(pubDate),
      byline: author,
      readTime: words > 0 ? readMins + " min read" : null,
      title: title || null,
      summary: summary || null,
      image: enclosureUrl || "/assets/images/placeholder-story.png",
      imageAlt: title || "Story image",
      substackUrl: link || null,
      body: paragraphs.length > 0 ? paragraphs : []
    });
  }

  return dispatches;
}

export function loadSiteData(filePath = SITE_DATA_PATH) {
  const src = fs.readFileSync(filePath, "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  if (!ctx.window.NEXUS_DATA) {
    throw new Error("window.NEXUS_DATA not found in " + filePath);
  }
  return ctx.window.NEXUS_DATA;
}

export function writeSiteData(dataObj, filePath = SITE_DATA_PATH) {
  const header =
    "// Single source of truth for The Nexus Report links and content.\n" +
    "// Dispatches and videos can be auto-synced via scripts/sync-feeds.mjs (see data/sources.json).\n\n";
  const output = header + "window.NEXUS_DATA = " + JSON.stringify(dataObj, null, 2) + ";\n";
  fs.writeFileSync(filePath, output, "utf8");
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "TheNexusReportSync/1.0 (+https://nexusreport.org)" }
  });
  if (!res.ok) {
    throw new Error("HTTP " + res.status + " fetching " + url);
  }
  return res.text();
}

export async function runSync() {
  const sources = JSON.parse(fs.readFileSync(SOURCES_PATH, "utf8"));
  const hasYouTube = Boolean(sources.youtubeChannelId);
  const hasSubstack = Boolean(sources.substackFeedUrl);

  if (!hasYouTube && !hasSubstack) {
    console.log("No youtubeChannelId or substackFeedUrl configured in data/sources.json; nothing to sync.");
    return false;
  }

  const data = loadSiteData();
  let updated = false;

  if (hasYouTube) {
    const ytUrl = "https://www.youtube.com/feeds/videos.xml?channel_id=" + encodeURIComponent(sources.youtubeChannelId);
    const xml = await fetchText(ytUrl);
    const videos = parseYouTubeFeed(xml, sources.maxVideos || 9);
    if (videos.length > 0) {
      data.videos = videos;
      updated = true;
      console.log("Synced " + videos.length + " YouTube video(s).");
    }
  }

  if (hasSubstack) {
    const xml = await fetchText(sources.substackFeedUrl);
    const dispatches = parseSubstackFeed(xml, sources.maxDispatches || 12);
    if (dispatches.length > 0) {
      data.dispatches = dispatches;
      updated = true;
      console.log("Synced " + dispatches.length + " Substack dispatch(es).");
    }
  }

  if (updated) {
    const maxHeadlines = sources.maxHeadlines || 6;
    const wire = [];
    for (const d of (data.dispatches || [])) {
      if (!d.title) continue;
      wire.push({
        topic: d.topic || "Article",
        time: d.date || "New",
        title: d.title,
        url: "/article.html?slug=" + encodeURIComponent(d.slug)
      });
    }
    for (const v of (data.videos || [])) {
      if (!v.title) continue;
      wire.push({
        topic: "YouTube",
        time: v.date || "Video",
        title: v.title,
        url: v.url || data.config.youtubeUrl
      });
    }
    if (wire.length > 0) {
      data.headlines = wire.slice(0, maxHeadlines);
    }

    const foundTopics = Array.from(
      new Set(
        (data.dispatches || [])
          .map((d) => d.topic)
          .filter(Boolean)
      )
    );
    if (foundTopics.length > 0) {
      data.topics = ["All", ...foundTopics.slice(0, 6)];
    }

    writeSiteData(data);
    console.log("Updated data/site-data.js.");
  }

  return updated;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runSync().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
