(function () {
  const data = window.NEXUS_DATA;
  if (!data) return;

  // Lucide-standard 24x24 icon paths for platform & UI controls
  const ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>',
    substack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16"/><path d="M4 8h16"/><path d="M4 12h16v9l-8-4.5L4 21v-9Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16"/><path d="M20 4L4 20"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    rss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
    play: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>'
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isExternal(url) {
    return /^https?:///i.test(url);
  }

  function videoThumb(v) {
    if (v.youtubeId) {
      return "https://i.ytimg.com/vi/" + encodeURIComponent(v.youtubeId) + "/hqdefault.jpg";
    }
    return v.thumbnail;
  }

  function videoHref(v) {
    if (v.youtubeId) {
      return "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtubeId);
    }
    return v.url || data.config.youtubeUrl;
  }

  // Hydrate shared masthead / platform strip / footer links
  function renderSharedChrome() {
    const platformLinks = document.getElementById("platform-links");
    if (platformLinks) {
      platformLinks.innerHTML = data.config.socials
        .map(function (s) {
          const ext = isExternal(s.url) ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<a class="platform-link" href="' +
            esc(s.url) +
            '"' +
            ext +
            ">" +
            (ICONS[s.id] || "") +
            "<span>" +
            esc(s.label) +
            "</span></a>"
          );
        })
        .join("");
    }

    const footerSocials = document.getElementById("footer-socials");
    if (footerSocials) {
      footerSocials.innerHTML = data.config.socials
        .map(function (s) {
          const ext = isExternal(s.url) ? ' target="_blank" rel="noopener noreferrer"' : "";
          return '<li><a href="' + esc(s.url) + '"' + ext + ">" + esc(s.label) + "</a></li>";
        })
        .join("");
    }

    document.querySelectorAll("[data-substack-link]").forEach(function (el) {
      el.setAttribute("href", data.config.substackUrl);
    });

    document.querySelectorAll("[data-youtube-link]").forEach(function (el) {
      el.setAttribute("href", data.config.youtubeUrl);
    });

    // Mobile nav toggle
    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  // Front Page Rendering
  function initFrontPage() {
    const leadSlot = document.getElementById("lead-story-slot");
    const dispatchesSlot = document.getElementById("dispatches-grid");
    const wireSlot = document.getElementById("wire-list");
    const videosSlot = document.getElementById("videos-grid");
    const topicsSlot = document.getElementById("topics-list");
    if (!leadSlot || !dispatchesSlot) return;

    let activeTopic = "All";
    let query = "";

    function matches(item) {
      const topicOk = activeTopic === "All" || item.topic === activeTopic;
      if (!topicOk) return false;
      if (!query) return true;
      const hay = (item.title + " " + (item.summary || "") + " " + item.topic).toLowerCase();
      return hay.indexOf(query) !== -1;
    }

    function renderTopics() {
      if (!topicsSlot) return;
      topicsSlot.innerHTML = data.topics
        .map(function (t) {
          const active = t === activeTopic ? " is-active" : "";
          return (
            '<button type="button" class="topic-btn' +
            active +
            '" data-topic="' +
            esc(t) +
            '">' +
            esc(t) +
            "</button>"
          );
        })
        .join("");

      topicsSlot.querySelectorAll(".topic-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTopic = btn.getAttribute("data-topic") || "All";
          renderTopics();
          renderContent();
        });
      });
    }

    function renderContent() {
      const filteredDispatches = data.dispatches.filter(matches);
      const filteredVideos = data.videos.filter(matches);
      const filteredWire = data.headlines.filter(matches);

      const banner = document.getElementById("filter-banner");
      const bannerText = document.getElementById("filter-banner-text");
      if (banner && bannerText) {
        if (activeTopic !== "All" || query) {
          const parts = [];
          if (activeTopic !== "All") parts.push("Topic: " + activeTopic);
          if (query) parts.push('Search: "' + query + '"');
          bannerText.textContent = "Showing " + parts.join(" | ");
          banner.classList.add("is-visible");
        } else {
          banner.classList.remove("is-visible");
        }
      }

      if (filteredDispatches.length === 0) {
        leadSlot.innerHTML = "";
        dispatchesSlot.innerHTML =
          '<p class="empty-state">No dispatches match that filter yet.</p>';
      } else {
        const lead = filteredDispatches[0];
        const rest = filteredDispatches.slice(1);
        const leadHref = "/article.html?slug=" + encodeURIComponent(lead.slug);

        leadSlot.innerHTML =
          '<article class="lead-story">' +
          '<a class="media-frame" href="' +
          esc(leadHref) +
          '"><img src="' +
          esc(lead.image) +
          '" alt="' +
          esc(lead.imageAlt) +
          '"></a>' +
          '<div class="story-meta">' +
          '<span class="kicker">' +
          esc(lead.topic) +
          "</span>" +
          '<span class="meta-sep">/</span>' +
          '<span class="meta-date">' +
          esc(lead.type) +
          " &middot; " +
          esc(lead.date) +
          "</span>" +
          "</div>" +
          '<h1 class="lead-headline"><a href="' +
          esc(leadHref) +
          '">' +
          esc(lead.title) +
          "</a></h1>" +
          '<p class="lead-summary">' +
          esc(lead.summary) +
          "</p>" +
          '<div class="action-row">' +
          '<a class="btn btn-red" href="' +
          esc(leadHref) +
          '">Read Dispatch</a>' +
          '<a class="btn btn-outline" href="' +
          esc(lead.substackUrl || data.config.substackUrl) +
          '" target="_blank" rel="noopener noreferrer">Substack ' +
          ICONS.external +
          "</a>" +
          "</div>" +
          "</article>";

        dispatchesSlot.innerHTML = rest
          .map(function (d) {
            const href = "/article.html?slug=" + encodeURIComponent(d.slug);
            return (
              '<article class="dispatch-item">' +
              '<a class="media-frame" href="' +
              esc(href) +
              '"><img src="' +
              esc(d.image) +
              '" alt="' +
              esc(d.imageAlt) +
              '"></a>' +
              '<div class="story-meta">' +
              '<span class="kicker-teal">' +
              esc(d.topic) +
              "</span>" +
              '<span class="meta-sep">/</span>' +
              '<span class="meta-date">' +
              esc(d.date) +
              "</span>" +
              "</div>" +
              '<h3 class="dispatch-headline"><a href="' +
              esc(href) +
              '">' +
              esc(d.title) +
              "</a></h3>" +
              '<p class="dispatch-summary">' +
              esc(d.summary) +
              "</p>" +
              "</article>"
            );
          })
          .join("");
      }

      if (wireSlot) {
        const wireList = filteredWire.length ? filteredWire : data.headlines;
        wireSlot.innerHTML = wireList
          .map(function (w) {
            return (
              '<li class="wire-item">' +
              '<div class="wire-meta"><span class="kicker">' +
              esc(w.topic) +
              '</span><span class="meta-sep">/</span><span class="meta-date">' +
              esc(w.time) +
              "</span></div>" +
              '<a class="wire-link" href="' +
              esc(w.url) +
              '">' +
              esc(w.title) +
              "</a>" +
              "</li>"
            );
          })
          .join("");
      }

      if (videosSlot) {
        const vList = filteredVideos.length ? filteredVideos : data.videos;
        videosSlot.innerHTML = vList
          .map(function (v) {
            const href = videoHref(v);
            return (
              '<article class="video-item">' +
              '<a class="video-thumb" href="' +
              esc(href) +
              '" target="_blank" rel="noopener noreferrer">' +
              '<img src="' +
              esc(videoThumb(v)) +
              '" alt="' +
              esc(v.title) +
              '">' +
              '<span class="video-badge">' +
              ICONS.play +
              " " +
              esc(v.duration) +
              "</span>" +
              "</a>" +
              '<h3 class="video-title"><a href="' +
              esc(href) +
              '" target="_blank" rel="noopener noreferrer">' +
              esc(v.title) +
              "</a></h3>" +
              '<div class="video-meta">' +
              esc(v.topic) +
              " &middot; " +
              esc(v.date) +
              "</div>" +
              "</article>"
            );
          })
          .join("");
      }
    }

    function bindSearch(inputEl) {
      if (!inputEl) return;
      inputEl.addEventListener("input", function () {
        query = inputEl.value.trim().toLowerCase();
        renderContent();
      });
    }

    bindSearch(document.getElementById("site-search"));
    bindSearch(document.getElementById("mobile-search"));

    const clearBtn = document.getElementById("clear-filter");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        activeTopic = "All";
        query = "";
        const s1 = document.getElementById("site-search");
        const s2 = document.getElementById("mobile-search");
        if (s1) s1.value = "";
        if (s2) s2.value = "";
        renderTopics();
        renderContent();
      });
    }

    renderTopics();
    renderContent();
  }

  // Article Reader Hydration
  function initArticlePage() {
    const slot = document.getElementById("article-root");
    if (!slot) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const item =
      data.dispatches.find(function (d) {
        return d.slug === slug;
      }) || data.dispatches[0];

    document.title = item.title + " - Nexus Report";

    const related = data.dispatches.filter(function (d) {
      return d.slug !== item.slug;
    });

    slot.innerHTML =
      '<a class="article-back" href="/">&larr; Back to Front Page</a>' +
      '<div class="story-meta">' +
      '<span class="kicker">' +
      esc(item.topic) +
      "</span>" +
      '<span class="meta-sep">/</span>' +
      '<span class="meta-date">' +
      esc(item.type) +
      "</span>" +
      "</div>" +
      '<h1 class="article-title">' +
      esc(item.title) +
      "</h1>" +
      '<p class="article-deck">' +
      esc(item.summary) +
      "</p>" +
      '<div class="article-byline-bar">' +
      "<span><strong>" +
      esc(item.byline) +
      "</strong> &middot; " +
      esc(item.date) +
      " &middot; " +
      esc(item.readTime) +
      "</span>" +
      '<div class="action-row">' +
      '<button type="button" class="btn btn-outline" id="copy-link-btn">Copy Link</button>' +
      '<a class="btn btn-red" href="' +
      esc(item.substackUrl || data.config.substackUrl) +
      '" target="_blank" rel="noopener noreferrer">Read on Substack</a>' +
      "</div>" +
      "</div>" +
      '<div class="media-frame"><img src="' +
      esc(item.image) +
      '" alt="' +
      esc(item.imageAlt) +
      '"></div>' +
      '<div class="article-body">' +
      item.body
        .map(function (p) {
          return "<p>" + esc(p) + "</p>";
        })
        .join("") +
      "</div>" +
      '<section class="related-band">' +
      '<h2 class="section-title" style="margin-bottom:18px;">More From Nexus Report</h2>' +
      '<div class="dispatches-grid">' +
      related
        .slice(0, 2)
        .map(function (r) {
          const href = "/article.html?slug=" + encodeURIComponent(r.slug);
          return (
            '<article class="dispatch-item">' +
            '<div class="story-meta"><span class="kicker-teal">' +
            esc(r.topic) +
            '</span><span class="meta-sep">/</span><span class="meta-date">' +
            esc(r.date) +
            "</span></div>" +
            '<h3 class="dispatch-headline"><a href="' +
            esc(href) +
            '">' +
            esc(r.title) +
            "</a></h3>" +
            '<p class="dispatch-summary">' +
            esc(r.summary) +
            "</p>" +
            "</article>"
          );
        })
        .join("") +
      "</div>" +
      "</section>";

    const copyBtn = document.getElementById("copy-link-btn");
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener("click", function () {
        navigator.clipboard.writeText(window.location.href).then(function () {
          copyBtn.textContent = "Copied";
          setTimeout(function () {
            copyBtn.textContent = "Copy Link";
          }, 1800);
        });
      });
    }
  }

  renderSharedChrome();
  initFrontPage();
  initArticlePage();
})();
