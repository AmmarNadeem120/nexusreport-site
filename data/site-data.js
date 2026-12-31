// Single source of truth for The Nexus Report links and content.
// Replace null values with real dispatches, videos, topics, and social URLs when ready.

window.NEXUS_DATA = {
  config: {
    name: "The Nexus Report",
    tagline: "Hosted by Evan and Ammar",
    logoUrl: null, // e.g. "/assets/logo.png" once your logo is ready
    email: "media@nexusreport.org",
    substackUrl: "https://substack.com/",
    youtubeUrl: "https://www.youtube.com/",
    socials: [
      { id: "youtube", label: "YouTube", url: "https://www.youtube.com/" },
      { id: "substack", label: "Substack", url: "https://substack.com/" },
      { id: "x", label: "X", url: "https://x.com/" },
      { id: "instagram", label: "Instagram", url: "https://www.instagram.com/" },
      { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" }
    ]
  },

  topics: [
    "All",
    "Topic 1",
    "Topic 2",
    "Topic 3"
  ],

  dispatches: [
    {
      slug: "placeholder-lead",
      featured: true,
      topic: null,
      type: null,
      date: null,
      byline: "Evan and Ammar",
      readTime: null,
      title: null,
      summary: null,
      image: "/assets/images/placeholder-story.png",
      imageAlt: "Lead story image placeholder",
      substackUrl: null,
      body: []
    },
    {
      slug: "placeholder-1",
      featured: false,
      topic: null,
      type: null,
      date: null,
      byline: "Evan and Ammar",
      readTime: null,
      title: null,
      summary: null,
      image: "/assets/images/placeholder-story.png",
      imageAlt: "Story image placeholder",
      substackUrl: null,
      body: []
    },
    {
      slug: "placeholder-2",
      featured: false,
      topic: null,
      type: null,
      date: null,
      byline: "Evan and Ammar",
      readTime: null,
      title: null,
      summary: null,
      image: "/assets/images/placeholder-story.png",
      imageAlt: "Story image placeholder",
      substackUrl: null,
      body: []
    },
    {
      slug: "placeholder-3",
      featured: false,
      topic: null,
      type: null,
      date: null,
      byline: "Evan and Ammar",
      readTime: null,
      title: null,
      summary: null,
      image: "/assets/images/placeholder-story.png",
      imageAlt: "Story image placeholder",
      substackUrl: null,
      body: []
    },
    {
      slug: "placeholder-4",
      featured: false,
      topic: null,
      type: null,
      date: null,
      byline: "Evan and Ammar",
      readTime: null,
      title: null,
      summary: null,
      image: "/assets/images/placeholder-story.png",
      imageAlt: "Story image placeholder",
      substackUrl: null,
      body: []
    }
  ],

  videos: [
    {
      id: "video-placeholder-1",
      topic: null,
      title: null,
      date: null,
      duration: null,
      youtubeId: null,
      url: null,
      thumbnail: "/assets/images/placeholder-video.png"
    },
    {
      id: "video-placeholder-2",
      topic: null,
      title: null,
      date: null,
      duration: null,
      youtubeId: null,
      url: null,
      thumbnail: "/assets/images/placeholder-video.png"
    },
    {
      id: "video-placeholder-3",
      topic: null,
      title: null,
      date: null,
      duration: null,
      youtubeId: null,
      url: null,
      thumbnail: "/assets/images/placeholder-video.png"
    }
  ],

  events: [
    { month: null, day: null, location: null, title: null, details: null, url: null },
    { month: null, day: null, location: null, title: null, details: null, url: null },
    { month: null, day: null, location: null, title: null, details: null, url: null }
  ],

  headlines: [
    { topic: null, time: null, title: null, url: null },
    { topic: null, time: null, title: null, url: null },
    { topic: null, time: null, title: null, url: null },
    { topic: null, time: null, title: null, url: null },
    { topic: null, time: null, title: null, url: null }
  ]
};
