// Single source of truth for Nexus Report links, dispatches, videos, and wire briefs.
// Update URLs in SITE_CONFIG.socials when your YouTube, Substack, and social handles are finalized.

window.NEXUS_DATA = {
  config: {
    name: "Nexus Report",
    tagline: "Independent Media & Analysis",
    email: "media@nexusreport.org",
    substackUrl: "https://substack.com/",
    youtubeUrl: "https://www.youtube.com/",
    socials: [
      { id: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
      { id: "substack", label: "Substack", url: "https://substack.com/" },
      { id: "x", label: "X", url: "https://x.com/" },
      { id: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
      { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" },
      { id: "rss", label: "RSS", url: "/rss.xml" }
    ]
  },

  topics: [
    "All",
    "AI & Compute",
    "Energy & Nuclear",
    "Markets",
    "Media & Tech"
  ],

  dispatches: [
    {
      slug: "inaugural-note-independent-desk",
      featured: true,
      topic: "Media & Tech",
      type: "Editorial Note",
      date: "Dec 31, 2026",
      byline: "Nexus Report Desk",
      readTime: "4 min read",
      title: "Why We Are Building Nexus Report: Independent Coverage of Technology, Power, and Markets",
      summary: "Most coverage of AI, energy infrastructure, and financial markets swings between press-release boosterism and surface-level outrage. Nexus Report focuses on primary sources, engineering constraints, and who actually bears the risk.",
      image: "/assets/images/lead-desk.png",
      imageAlt: "Nexus Report editorial desk broadcast graphic",
      substackUrl: "https://substack.com/",
      body: [
        "Technology, energy, and capital markets now move as one connected system. Decisions about model architecture turn into multi-gigawatt grid bottlenecks; financing structures decide which infrastructure projects ever break ground; platform algorithms shape how the public argues about all of it.",
        "Nexus Report is an independent publication and video desk built to cover those intersections directly. We publish written dispatches on the open web and Substack alongside video breakdowns on YouTube, with no corporate underwriting and no sponsor scripts.",
        "Our editorial focus rests on four beats: AI and compute economics, baseload energy and nuclear infrastructure, financial markets and risk allocation, and the business of modern media platforms.",
        "Every piece starts from primary material -- technical papers, regulatory filings, financial statements, and reproducible data -- so readers can check the underlying claims for themselves rather than taking a pundit's word for it.",
        "New dispatches and video episodes are published here first and syndicated through Substack, YouTube, and RSS. For tips, documents, or correspondence, reach the desk at media@nexusreport.org."
      ]
    },
    {
      slug: "ai-compute-inference-economics",
      featured: false,
      topic: "AI & Compute",
      type: "Beat Brief",
      date: "Dec 31, 2026",
      byline: "Nexus Report Desk",
      readTime: "3 min read",
      title: "Beyond Benchmark Hype: Following Silicon, Memory Bandwidth, and Serving Costs",
      summary: "What separates a headline model release from a system that can actually run economically at scale -- and why serving architecture matters as much as parameter counts.",
      image: "/assets/images/ai-compute.png",
      imageAlt: "AI and compute architecture editorial diagram",
      substackUrl: "https://substack.com/",
      body: [
        "Public AI coverage tends to treat model launches like leaderboard sprints while ignoring the systems math underneath. Once a model leaves a demo stage, memory bandwidth, KV-cache footprint, latency tails, and utilization dictate whether a deployment is viable.",
        "On the AI & Compute beat, Nexus Report tracks both sides of the stack: where architectural ideas genuinely change capability or efficiency, and where marketing claims outrun the hardware and unit economics.",
        "We also pay close attention to independent evaluation and reproducibility -- open weights, transparent prompts, and experiments cheap enough for people outside the largest labs to verify."
      ]
    },
    {
      slug: "energy-nuclear-grid-constraints",
      featured: false,
      topic: "Energy & Nuclear",
      type: "Beat Brief",
      date: "Dec 31, 2026",
      byline: "Nexus Report Desk",
      readTime: "3 min read",
      title: "Firm Power Meets Data-Center Load: Nuclear Licensing, Transmission, and Physical Reality",
      summary: "Software scales in months; substations, turbines, and reactors move on multi-year timelines. A look at the physical bottlenecks governing the next decade of electricity demand.",
      image: "/assets/images/energy-nuclear.png",
      imageAlt: "Energy and nuclear baseload capacity editorial graphic",
      substackUrl: "https://substack.com/",
      body: [
        "Every major compute announcement eventually collides with the electric grid. Interconnection queues, transformer lead times, siting politics, and NRC licensing milestones are now front-page technology stories.",
        "Our Energy & Nuclear beat tracks how industrial and data-center power projects actually get originated, permitted, financed, and built -- separating real shovel-ready capacity from speculative announcements."
      ]
    },
    {
      slug: "markets-capital-incentives",
      featured: false,
      topic: "Markets",
      type: "Beat Brief",
      date: "Dec 31, 2026",
      byline: "Nexus Report Desk",
      readTime: "3 min read",
      title: "Following the Balance Sheet: Capital Expenditures, Derivatives, and Market Incentives",
      summary: "How capital structure, risk transfer, and speculative retail platforms reshape incentives across technology and real-world industry.",
      image: "/assets/images/markets-systems.png",
      imageAlt: "Markets and capital expenditure editorial chart",
      substackUrl: "https://substack.com/",
      body: [
        "Incentives show up in cash-flow statements long before they appear in public speeches. When hyperscalers commit tens of billions to depreciating hardware or retail platforms turn everyday news into leveraged wagers, the financial mechanics tell the story.",
        "On the Markets beat, Nexus Report examines capital allocation, derivatives and risk management, and the structural forces linking Wall Street balance sheets to engineering decisions."
      ]
    },
    {
      slug: "media-platforms-attention",
      featured: false,
      topic: "Media & Tech",
      type: "Beat Brief",
      date: "Dec 31, 2026",
      byline: "Nexus Report Desk",
      readTime: "3 min read",
      title: "Algorithmic Distribution and the Open Web: Why Independent Outlets Need Their Own Home",
      summary: "Relying purely on social feeds leaves independent reporting exposed to ranking changes and platform lock-in. Pairing YouTube and Substack with an owned web archive.",
      image: "/assets/images/media-platforms.png",
      imageAlt: "Media and platform distribution editorial graphic",
      substackUrl: "https://substack.com/",
      body: [
        "Social platforms and video algorithms are indispensable for reaching new audiences, yet they remain rented ground. A ranking tweak or account lock can erase years of work overnight.",
        "Publishing on nexusreport.org with open HTML and an RSS feed -- while meeting audiences on YouTube, Substack, and social channels -- keeps the archive permanent and directly accessible."
      ]
    }
  ],

  videos: [
    {
      id: "nexus-channel-intro",
      topic: "Media & Tech",
      title: "Nexus Report on YouTube: Full Broadcasts & Technical Breakdowns",
      date: "Channel Launch",
      duration: "YouTube",
      youtubeId: "",
      url: "https://www.youtube.com/",
      thumbnail: "/assets/images/video-broadcast.png"
    },
    {
      id: "ai-economics-series",
      topic: "AI & Compute",
      title: "Series Preview: Auditing AI Infrastructure, Silicon & Serving Economics",
      date: "Upcoming",
      duration: "Deep Dive",
      youtubeId: "",
      url: "https://www.youtube.com/",
      thumbnail: "/assets/images/ai-compute.png"
    },
    {
      id: "energy-grid-series",
      topic: "Energy & Nuclear",
      title: "Series Preview: Nuclear Power, Grid Queues & Data-Center Reality",
      date: "Upcoming",
      duration: "Explainer",
      youtubeId: "",
      url: "https://www.youtube.com/",
      thumbnail: "/assets/images/energy-nuclear.png"
    }
  ],

  headlines: [
    {
      topic: "Media & Tech",
      time: "Editorial",
      title: "Nexus Report launches independent web desk at nexusreport.org",
      url: "/article.html?slug=inaugural-note-independent-desk"
    },
    {
      topic: "AI & Compute",
      time: "Beat",
      title: "Following silicon, KV-cache bottlenecks, and real LLM serving economics",
      url: "/article.html?slug=ai-compute-inference-economics"
    },
    {
      topic: "Energy & Nuclear",
      time: "Beat",
      title: "Tracking nuclear licensing, interconnection queues, and baseload power",
      url: "/article.html?slug=energy-nuclear-grid-constraints"
    },
    {
      topic: "Markets",
      time: "Beat",
      title: "Balance sheets, derivatives, and where financial engineering meets industry",
      url: "/article.html?slug=markets-capital-incentives"
    },
    {
      topic: "Media & Tech",
      time: "Open Web",
      title: "Subscribe directly via RSS or follow full essays on Substack",
      url: "/rss.xml"
    }
  ]
};
