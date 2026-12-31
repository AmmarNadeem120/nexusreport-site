import test from "node:test";
import assert from "node:assert/strict";
import { parseYouTubeFeed, parseSubstackFeed } from "./sync-feeds.mjs";

const sampleYouTubeXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015">
  <entry>
    <yt:videoId>abc123XYZ89</yt:videoId>
    <title>Episode 1: Opening Broadcast &amp; Notes</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=abc123XYZ89"/>
    <published>2026-12-31T15:00:00+00:00</published>
  </entry>
</feed>`;

const sampleSubstackXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <item>
      <title><![CDATA[First Issue: Evan &amp; Ammar]]></title>
      <link>https://example.substack.com/p/first-issue</link>
      <pubDate>Thu, 31 Dec 2026 12:00:00 GMT</pubDate>
      <dc:creator>Evan and Ammar</dc:creator>
      <category>Politics</category>
      <description><![CDATA[<p>A concise intro paragraph.</p>]]></description>
      <content:encoded><![CDATA[<p>Paragraph one.</p><p>Paragraph two with <strong>markup</strong>.</p>]]></content:encoded>
      <enclosure url="https://example.com/cover.jpg" type="image/jpeg"/>
    </item>
  </channel>
</rss>`;

test("parseYouTubeFeed extracts video id, title, date, and thumbnail", () => {
  const videos = parseYouTubeFeed(sampleYouTubeXml, 5);
  assert.equal(videos.length, 1);
  assert.equal(videos[0].youtubeId, "abc123XYZ89");
  assert.equal(videos[0].title, "Episode 1: Opening Broadcast & Notes");
  assert.equal(videos[0].date, "Dec 31, 2026");
  assert.equal(videos[0].thumbnail, "https://i.ytimg.com/vi/abc123XYZ89/hqdefault.jpg");
});

test("parseSubstackFeed extracts clean text, cover image, slug, and metadata", () => {
  const posts = parseSubstackFeed(sampleSubstackXml, 5);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].slug, "first-issue-evan-ammar");
  assert.equal(posts[0].title, "First Issue: Evan & Ammar");
  assert.equal(posts[0].topic, "Politics");
  assert.equal(posts[0].byline, "Evan and Ammar");
  assert.equal(posts[0].image, "https://example.com/cover.jpg");
  assert.deepEqual(posts[0].body, ["Paragraph one.", "Paragraph two with markup."]);
});
