(function () {
  const data = window.NEXUS_DATA;
  if (!data) return;

  const ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>',
    substack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16"/><path d="M4 8h16"/><path d="M4 12h16v9l-8-4.5L4 21v-9Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16"/><path d="M20 4L4 20"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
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

  function val(v, fallback) {
    return v === null || v === undefined || v === "" ? (fallback || "null") : v;
  }

  function isExternal(url) {
    return /^https?:///i.test(url || "");
  }

  function videoThumb(v) {
    if (v.youtubeId) {
      return "https://i.ytimg.com/vi/" + encodeURIComponent(v.youtubeId) + "/hqdefault.jpg";
    }
    return v.thumbnail || "/assets/images/placeholder-video.png";
  }

  function videoHref(v) {
    if (v.youtubeId) {
      return "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtubeId);
    }
    return v.url || data.config.youtubeUrl;
  }

  function dispatchCardHtml(d) {
    const href = "/article.html?slug=" + encodeURIComponent(d.slug);
    return (
      '<article class="dispatch-item">' +
      '<a class="media-frame" href="' + esc(href) + '">' +
      '<img src="' + esc(d.image) + '" alt="' + esc(d.imageAlt || "Story image") + '">' +
      "</a>" +
      '<div class="story-meta">' +
      '<span class="kicker-teal">' + esc(val(d.topic, "null")) + "</span>" +
      '<span class="meta-sep">/</span>' +
      '<span class="meta-date">' + esc(val(d.date, "null")) + "</span>" +
      "</div>" +
      '<h3 class="dispatch-headline"><a href="' + esc(href) + '">' + esc(val(d.title, "null")) + "</a></h3>" +
      '<p class="dispatch-summary">' + esc(val(d.summary, "null")) + "</p>" +
      "</article>"
    );
  }

  function videoCardHtml(v) {
    const href = videoHref(v);
    return (
      '<article class="video-item">' +
      '<a class="video-thumb" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
      '<img src="' + esc(videoThumb(v)) + '" alt="' + esc(val(v.title, "Video placeholder")) + '">' +
      '<span class="video-badge">' + ICONS.play + " " + esc(val(v.duration, "null")) + "</span>" +
      "</a>" +
      '<h3 class="video-title"><a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(val(v.title, "null")) + "</a></h3>" +
      '<div class="video-meta">' + esc(val(v.topic, "null")) + " &middot; " + esc(val(v.date, "null")) + "</div>" +
      "</article>"
    );
  }

  function renderSharedChrome() {
    if (data.config.logoUrl) {
      document.querySelectorAll("[data-logo-slot]").forEach(function (slot) {
        slot.classList.add("has-logo");
        slot.innerHTML =
          '<img src="' + esc(data.config.logoUrl) + '" alt="' + esc(data.config.name) + ' logo">';
      });
    }

    const platformLinks = document.getElementById("platform-links");
    if (platformLinks) {
      platformLinks.innerHTML = data.config.socials
        .map(function (s) {
          const ext = isExternal(s.url) ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<a class="platform-link" href="' + esc(s.url) + '"' + ext + ">" +
            (ICONS[s.id] || "") +
            "<span>" + esc(s.label) + "</span></a>"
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

    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  function initListingPages() {
    const pageType = document.body.getAttribute("data-page");
    if (!pageType || pageType === "about" || pageType === "404") return;

    const leadSlot = document.getElementById("lead-story-slot");
    const dispatchesSlot = document.getElementById("dispatches-grid");
    const archiveDispatchesSlot = document.getElementById("archive-dispatches-grid");
    const wireSlot = document.getElementById("wire-list");
    const videosSlot = document.getElementById("videos-grid");
    const topicsSlot = document.getElementById("topics-list");
    const topicsDirSlot = document.getElementById("topics-directory");

    const params = new URLSearchParams(window.location.search);
    let activeTopic = params.get("topic") || "All";
    if (data.topics.indexOf(activeTopic) === -1) activeTopic = "All";
    let query = "";

    function matches(item) {
      const topicOk = activeTopic === "All" || item.topic === activeTopic;
      if (!topicOk) return false;
      if (!query) return true;
      const hay = [item.title, item.summary, item.topic].filter(Boolean).join(" ").toLowerCase();
      return hay.indexOf(query) !== -1;
    }

    function renderTopics() {
      if (topicsSlot) {
        if (pageType === "home") {
          // On the front page, topic links navigate directly to /topics/?topic=...
          topicsSlot.innerHTML = data.topics
            .map(function (t) {
              const href = t === "All" ? "/topics/" : "/topics/?topic=" + encodeURIComponent(t);
              return '<a class="topic-btn" style="text-decoration:none;" href="' + esc(href) + '">' + esc(t) + "</a>";
            })
            .join("");
        } else {
          topicsSlot.innerHTML = data.topics
            .map(function (t) {
              const active = t === activeTopic ? " is-active" : "";
              return '<button type="button" class="topic-btn' + active + '" data-topic="' + esc(t) + '">' + esc(t) + "</button>";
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
      }

      if (topicsDirSlot) {
        topicsDirSlot.innerHTML = data.topics
          .map(function (t) {
            const active = t === activeTopic ? " is-active" : "";
            return '<button type="button" class="topic-card-btn' + active + '" data-topic="' + esc(t) + '">' + esc(t) + "</button>";
          })
          .join("");

        topicsDirSlot.querySelectorAll(".topic-card-btn").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeTopic = btn.getAttribute("data-topic") || "All";
            const nextUrl = activeTopic === "All" ? "/topics/" : "/topics/?topic=" + encodeURIComponent(activeTopic);
            if (window.history && window.history.replaceState) {
              window.history.replaceState(null, "", nextUrl);
            }
            renderTopics();
            renderContent();
          });
        });
      }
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

      if (leadSlot && dispatchesSlot) {
        if (filteredDispatches.length === 0) {
          leadSlot.innerHTML = "";
          dispatchesSlot.innerHTML = '<p class="empty-state">No dispatches match that filter yet.</p>';
        } else {
          const lead = filteredDispatches[0];
          const rest = filteredDispatches.slice(1);
          const leadHref = "/article.html?slug=" + encodeURIComponent(lead.slug);

          leadSlot.innerHTML =
            '<article class="lead-story">' +
            '<a class="media-frame" href="' + esc(leadHref) + '"><img src="' + esc(lead.image) + '" alt="' + esc(lead.imageAlt || "Lead story image") + '"></a>' +
            '<div class="story-meta">' +
            '<span class="kicker">' + esc(val(lead.topic, "null")) + "</span>" +
            '<span class="meta-sep">/</span>' +
            '<span class="meta-date">' + esc(val(lead.date, "null")) + "</span>" +
            "</div>" +
            '<h1 class="lead-headline"><a href="' + esc(leadHref) + '">' + esc(val(lead.title, "null")) + "</a></h1>" +
            '<p class="lead-summary">' + esc(val(lead.summary, "null")) + "</p>" +
            '<div class="action-row">' +
            '<a class="btn btn-red" href="' + esc(leadHref) + '">Read Dispatch</a>' +
            '<a class="btn btn-outline" href="' + esc(lead.substackUrl || data.config.substackUrl) + '" target="_blank" rel="noopener noreferrer">Substack ' + ICONS.external + "</a>" +
            "</div>" +
            "</article>";

          dispatchesSlot.innerHTML = rest.map(dispatchCardHtml).join("");
        }
      }

      if (archiveDispatchesSlot) {
        archiveDispatchesSlot.innerHTML = filteredDispatches.length
          ? filteredDispatches.map(dispatchCardHtml).join("")
          : '<p class="empty-state">No dispatches match that filter yet.</p>';
      }

      if (wireSlot) {
        const wireList = filteredWire.length ? filteredWire : data.headlines;
        wireSlot.innerHTML = wireList
          .map(function (w) {
            const href = w.url || "/dispatches/";
            return (
              '<li class="wire-item">' +
              '<div class="wire-meta"><span class="kicker">' + esc(val(w.topic, "null")) + '</span><span class="meta-sep">/</span><span class="meta-date">' + esc(val(w.time, "null")) + "</span></div>" +
              '<a class="wire-link" href="' + esc(href) + '">' + esc(val(w.title, "null")) + "</a>" +
              "</li>"
            );
          })
          .join("");
      }

      if (videosSlot) {
        videosSlot.innerHTML = filteredVideos.length
          ? filteredVideos.map(videoCardHtml).join("")
          : '<p class="empty-state">No videos match that filter yet.</p>';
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
        if (pageType === "topics" && window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "/topics/");
        }
        renderTopics();
        renderContent();
      });
    }

    renderTopics();
    renderContent();
  }

  function initArticlePage() {
    const slot = document.getElementById("article-root");
    if (!slot) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const item =
      data.dispatches.find(function (d) {
        return d.slug === slug;
      }) || data.dispatches[0];

    document.title = val(item.title, "Dispatch") + " - The Nexus Report";

    const related = data.dispatches.filter(function (d) {
      return d.slug !== item.slug;
    });

    const bodyParagraphs =
      item.body && item.body.length > 0 ? item.body : ["null"];

    slot.innerHTML =
      '<a class="article-back" href="/dispatches/">&larr; All Dispatches</a>' +
      '<div class="story-meta">' +
      '<span class="kicker">' + esc(val(item.topic, "null")) + "</span>" +
      '<span class="meta-sep">/</span>' +
      '<span class="meta-date">' + esc(val(item.type, "null")) + "</span>" +
      "</div>" +
      '<h1 class="article-title">' + esc(val(item.title, "null")) + "</h1>" +
      '<p class="article-deck">' + esc(val(item.summary, "null")) + "</p>" +
      '<div class="article-byline-bar">' +
      "<span><strong>" + esc(val(item.byline, "Evan and Ammar")) + "</strong> &middot; " + esc(val(item.date, "null")) + " &middot; " + esc(val(item.readTime, "null")) + "</span>" +
      '<div class="action-row">' +
      '<button type="button" class="btn btn-outline" id="copy-link-btn">Copy Link</button>' +
      '<a class="btn btn-red" href="' + esc(item.substackUrl || data.config.substackUrl) + '" target="_blank" rel="noopener noreferrer">Read on Substack</a>' +
      "</div>" +
      "</div>" +
      '<div class="media-frame"><img src="' + esc(item.image) + '" alt="' + esc(item.imageAlt || "Story image") + '"></div>' +
      '<div class="article-body">' +
      bodyParagraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "</div>" +
      '<section class="related-band">' +
      '<h2 class="section-title" style="margin-bottom:18px;">More From The Nexus Report</h2>' +
      '<div class="dispatches-grid">' +
      related.slice(0, 2).map(dispatchCardHtml).join("") +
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


  function eventRowHtml(ev, includeDetails) {
    const href = ev.url || "/events/";
    const ext = isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
    const detailsHtml = includeDetails
      ? '<p class="event-details">' + esc(val(ev.details, "null")) + "</p>"
      : "";
    return (
      '<li class="event-row">' +
      '<div class="event-date-badge" aria-hidden="true">' +
      '<span class="event-month">' + esc(val(ev.month, "null")) + "</span>" +
      '<span class="event-day">' + esc(val(ev.day, "--")) + "</span>" +
      "</div>" +
      '<div class="event-info">' +
      '<div class="event-location">' + esc(val(ev.location, "null")) + "</div>" +
      '<a class="event-title" href="' + esc(href) + '"' + ext + ">" + esc(val(ev.title, "null")) + "</a>" +
      detailsHtml +
      "</div>" +
      "</li>"
    );
  }

  function renderEvents() {
    const list = data.events || [];
    const railSlot = document.getElementById("rail-events-list");
    if (railSlot) {
      railSlot.innerHTML = list.slice(0, 3).map(function (ev) { return eventRowHtml(ev, false); }).join("");
    }
    const archiveSlot = document.getElementById("archive-events-list");
    if (archiveSlot) {
      archiveSlot.innerHTML = list.length
        ? list.map(function (ev) { return eventRowHtml(ev, true); }).join("")
        : '<li class="empty-state">No upcoming events listed yet.</li>';
    }
  }

  renderSharedChrome();
  renderEvents();
  initListingPages();
  initArticlePage();
})();
