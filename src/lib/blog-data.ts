export type BlogCategory = "Running" | "Mindset" | "Speaking" | "Coaching";

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  readingTime: string;
  date: string;
  thumbnail: string;
  content: string[];
};

// TODO: Replace this local placeholder data with CMS or Supabase content.
export const blogPosts: BlogPost[] = [
  {
    slug: "100-kilometers-alone-in-dubai",
    category: "Running",
    title: "What 100 Kilometers Alone in Dubai Taught Me About Self-Leadership",
    excerpt:
      "When there is no support crew and no crowd at kilometer 74, motivation disappears—and what remains is the quality of the promises you keep to yourself.",
    readingTime: "6 min read",
    date: "Dec 12, 2026",
    thumbnail: "/images/hero-running.jpg",
    content: [
      "There is a point in a long effort when motivation stops being useful. The mind is tired, the body is negotiating, and the work has become simple: keep the next promise.",
      "Endurance teaches that progress rarely feels dramatic. It is built through pacing, hydration, honest self-talk, and the willingness to remain present when the finish is still far away.",
      "The lesson carries beyond the road. In coaching, leadership, and speaking, sustainable growth begins with small commitments maintained when nobody is watching.",
    ],
  },
  {
    slug: "quiet-discipline-of-morning-reflection",
    category: "Mindset",
    title: "The Quiet Discipline of Morning Reflection",
    excerpt:
      "How ten honest minutes with a blank page can untangle weeks of hesitation and restore clear direction.",
    readingTime: "5 min read",
    date: "Nov 28, 2026",
    thumbnail: "/images/blog-morning-reflection.jpg",
    content: [
      "A useful reflection practice does not need elaborate structure. It starts with a few quiet minutes, a written question, and an honest answer.",
      "Ask what matters today, what fear is influencing the plan, and what deliberate action would make the day meaningful.",
    ],
  },
  {
    slug: "speaking-without-performing",
    category: "Speaking",
    title: "Speaking Without Performing",
    excerpt:
      "Why audiences connect with grounded presence far more than rehearsed perfection on stage.",
    readingTime: "4 min read",
    date: "Nov 14, 2026",
    thumbnail: "/images/achievement-speaking.jpg",
    content: [
      "Clear speaking begins with a clear message. When the speaker stops trying to appear impressive, attention can move toward what the audience genuinely needs.",
      "Presence is practiced through preparation, breath, deliberate pauses, and a willingness to speak as a human rather than a performance.",
    ],
  },
  {
    slug: "beyond-your-comfort-zone-without-burnout",
    category: "Coaching",
    title: "Beyond Your Comfort Zone Without Burnout",
    excerpt:
      "A practical framework for stretching your capacity sustainably across ninety days of intentional action.",
    readingTime: "7 min read",
    date: "Oct 30, 2026",
    thumbnail: "/images/blog-coaching.jpg",
    content: [
      "Growth is not a demand to operate at maximum intensity. Sustainable progress combines challenge with recovery and clarity.",
      "Choose a direction, reduce the first step to a repeatable action, and review the evidence honestly at a consistent interval.",
    ],
  },
  {
    slug: "discipline-as-daily-freedom",
    category: "Mindset",
    title: "Discipline as Daily Freedom",
    excerpt:
      "How a small structure can reduce decision fatigue and create room for meaningful work.",
    readingTime: "5 min read",
    date: "Oct 16, 2026",
    thumbnail: "/images/blog-discipline.jpg",
    content: [
      "Discipline becomes useful when it creates margin rather than restriction. A good structure protects the time and energy needed for purposeful action.",
      "Start with the few commitments that support the life you say you want, then make them clear enough to repeat.",
    ],
  },
];
