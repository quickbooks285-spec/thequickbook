export type Category =
  | "Self-Help"
  | "Business"
  | "Psychology"
  | "Philosophy"
  | "Science"
  | "Leadership"
  | "Productivity"
  | "Finance";

export interface Book {
  slug: string;
  title: string;
  author: string;
  category: Category;
  readTime: string;
  coverColor: string;
  rating: number;
  tagline: string;
  keyIdeas: string[];
  summary: string;
  chapters: { title: string; content: string }[];
}

export const books: Book[] = [
  {
    slug: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    readTime: "8 min",
    coverColor: "#1e3a5f",
    rating: 4.9,
    tagline: "Tiny changes, remarkable results.",
    keyIdeas: [
      "1% better every day compounds into extraordinary results over time.",
      "Focus on systems, not goals — goals set direction, systems drive progress.",
      "Identity-based habits: become the person who does the habit, not just the outcome.",
      "The Four Laws: make it obvious, attractive, easy, and satisfying.",
      "Environment design is more powerful than willpower.",
    ],
    summary:
      "Atomic Habits by James Clear offers a proven framework for improving every day. Clear argues that real change comes not from grand gestures but from tiny 1% improvements that compound over time. The book reveals how habits are formed through cue-craving-response-reward loops and teaches practical strategies to build good habits and break bad ones by reshaping your identity and environment rather than relying on motivation.",
    chapters: [
      {
        title: "The Surprising Power of Tiny Habits",
        content:
          "Improving by just 1% each day results in being 37 times better after a year. Most people overestimate what they can do in a month and underestimate what they can do in a decade. Small habits don't seem to make a difference at first — then they cross a threshold and suddenly produce a breakthrough.",
      },
      {
        title: "How Your Habits Shape Your Identity",
        content:
          "The most effective way to change your habits is to change who you believe you are. Every action you take is a vote for the type of person you want to become. Outcomes are about what you get, processes are about what you do, and identity is about what you believe.",
      },
      {
        title: "The Four Laws of Behavior Change",
        content:
          "To build a good habit: make it obvious (cue), make it attractive (craving), make it easy (response), make it satisfying (reward). To break a bad habit, invert these laws: make it invisible, unattractive, difficult, and unsatisfying.",
      },
      {
        title: "Environment Is the Invisible Hand",
        content:
          "Small changes in context can lead to large changes in behavior over time. Every habit is initiated by a cue, and we are more likely to notice cues that stand out. Design your environment so positive cues are obvious and negative ones are hidden.",
      },
    ],
  },
  {
    slug: "thinking-fast-and-slow",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Psychology",
    readTime: "10 min",
    coverColor: "#2d4a22",
    rating: 4.8,
    tagline: "Two systems drive the way we think.",
    keyIdeas: [
      "System 1 thinks fast, automatic, and emotionally; System 2 thinks slow and deliberately.",
      "We are overconfident in our judgments and prone to cognitive biases.",
      "Anchoring, availability bias, and loss aversion distort our decisions.",
      "WYSIATI: What You See Is All There Is — we jump to conclusions from limited data.",
      "Happiness is not just about outcomes but also how we experience and remember moments.",
    ],
    summary:
      "Nobel laureate Daniel Kahneman reveals the two systems that govern the way we think: System 1, which is fast, intuitive, and emotional, and System 2, which is slow, deliberate, and logical. Through decades of research with Amos Tversky, Kahneman shows how cognitive biases arise from the conflict between these systems and how they influence everything from personal decisions to economic policy.",
    chapters: [
      {
        title: "Two Systems",
        content:
          "System 1 operates automatically and quickly, with little or no effort. System 2 allocates attention to effortful mental activities. System 2 is lazy and often endorses System 1's intuitive judgments without scrutiny. Most errors in judgment come from trusting System 1 when System 2 should be engaged.",
      },
      {
        title: "Heuristics and Biases",
        content:
          "Anchoring occurs when we rely too heavily on the first piece of information offered. Availability bias makes us judge frequency by how easily examples come to mind. Representativeness leads us to judge by resemblance rather than statistical likelihood.",
      },
      {
        title: "Overconfidence",
        content:
          "We are prone to WYSIATI — we build the most coherent story from the information available and believe it. This makes us overconfident. Experts are often no better than algorithms at predicting outcomes, yet we trust human judgment.",
      },
      {
        title: "Choices and Loss Aversion",
        content:
          "Losses loom larger than gains — losing $100 feels twice as bad as gaining $100 feels good. Prospect theory replaces expected utility theory as a more accurate description of human decision-making under uncertainty.",
      },
    ],
  },
  {
    slug: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    readTime: "7 min",
    coverColor: "#3b1f2b",
    rating: 4.7,
    tagline: "Focus is the new superpower.",
    keyIdeas: [
      "Deep work is the ability to focus without distraction on cognitively demanding tasks.",
      "Shallow work is logistical and rarely creates new value — deep work does.",
      "The ability to learn hard things quickly requires deep work.",
      "Schedule every minute of your day to protect deep work blocks.",
      "Quit social media and embrace boredom to strengthen your concentration.",
    ],
    summary:
      "Cal Newport argues that the ability to perform deep, focused work is becoming increasingly rare yet increasingly valuable. In an economy that rewards complex problem-solving, those who cultivate the skill of deep work will thrive. Newport provides practical rules for transforming your work habits — scheduling depth, embracing boredom, and quitting distracting technologies.",
    chapters: [
      {
        title: "Deep Work Is Valuable",
        content:
          "Two core abilities for thriving in the new economy: the ability to quickly master hard things, and the ability to produce at an elite level. Both depend on deep work. As machines automate routine cognitive tasks, deep thinking becomes the differentiator.",
      },
      {
        title: "Deep Work Is Rare",
        content:
          "Modern knowledge work defaults to busyness as a proxy for productivity. Open offices, instant messaging, and social media all fragment attention. The metric black hole — difficulty measuring knowledge work output — lets shallow habits proliferate.",
      },
      {
        title: "Rules for Deep Work",
        content:
          "Choose a depth philosophy (monastic, bimodal, rhythmic, or journalistic) that fits your life. Ritualize your deep work sessions. Work with great intensity during scheduled blocks. Embrace downtime — your unconscious mind keeps working.",
      },
      {
        title: "Quit Social Media",
        content:
          "Apply the craftsman approach to tool selection: adopt a tool only if its benefits substantially outweigh its negatives. Most social media tools provide fragmented benefit at the cost of deep focus. Experiment with a 30-day digital detox.",
      },
    ],
  },
  {
    slug: "the-lean-startup",
    title: "The Lean Startup",
    author: "Eric Ries",
    category: "Business",
    readTime: "9 min",
    coverColor: "#1a3a4a",
    rating: 4.6,
    tagline: "Build, measure, learn — then repeat.",
    keyIdeas: [
      "Validated learning: run experiments to test business hypotheses rigorously.",
      "The MVP (Minimum Viable Product) lets you test assumptions with minimal effort.",
      "Build-Measure-Learn: the core feedback loop of the lean startup.",
      "Pivot or persevere: be willing to change direction based on data.",
      "Innovation accounting tracks progress when traditional metrics don't apply.",
    ],
    summary:
      "Eric Ries presents a scientific approach to creating and managing startups. By applying lean manufacturing principles to entrepreneurship, he introduces the Build-Measure-Learn feedback loop, the concept of the Minimum Viable Product, and validated learning. The result is a methodology that helps startups succeed by quickly discovering if a business model is viable before running out of resources.",
    chapters: [
      {
        title: "Start",
        content:
          "Entrepreneurship is management. A startup is a human institution designed to create a new product or service under conditions of extreme uncertainty. The goal is to figure out what to build as quickly as possible by testing assumptions.",
      },
      {
        title: "Leap of Faith Assumptions",
        content:
          "Every business plan rests on leap-of-faith assumptions — the riskiest elements of a startup's plan. The value hypothesis tests whether a product delivers value to customers; the growth hypothesis tests how new customers discover it.",
      },
      {
        title: "The MVP",
        content:
          "The minimum viable product helps entrepreneurs start the learning process as quickly as possible. It is not necessarily the smallest product imaginable but the fastest way to get through the Build-Measure-Learn loop with minimum effort.",
      },
      {
        title: "Pivot or Persevere",
        content:
          "A pivot is a structured course correction designed to test a new fundamental hypothesis. Successful pivots include zoom-in, zoom-out, customer segment, customer need, platform, business architecture, value capture, engine of growth, channel, and technology pivots.",
      },
    ],
  },
  {
    slug: "sapiens",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Science",
    readTime: "11 min",
    coverColor: "#4a2900",
    rating: 4.8,
    tagline: "A brief history of humankind.",
    keyIdeas: [
      "Cognitive Revolution: 70,000 years ago, Homo sapiens developed unique language and imagination.",
      "Agricultural Revolution: farming gave more food but arguably worse lives for most people.",
      "Money, religion, and nations are shared fictions that enable large-scale cooperation.",
      "Scientific Revolution: humans admitted ignorance and began empirical inquiry.",
      "The future: sapiens may merge with technology to become something post-human.",
    ],
    summary:
      "Yuval Noah Harari takes readers on a sweeping journey through the entire history of humanity — from the evolution of Homo sapiens in Africa to the political and technological revolutions of today. He argues that what sets humans apart is our ability to believe in shared myths — money, nations, corporations, religion — that allow millions of strangers to cooperate. A provocative, mind-expanding read.",
    chapters: [
      {
        title: "The Cognitive Revolution",
        content:
          "Around 70,000 years ago, Homo sapiens developed cognitive abilities that no other animal possessed: the ability to speak about things that don't exist. This enabled social cooperation at unprecedented scales and drove Homo sapiens to the top of the food chain.",
      },
      {
        title: "The Agricultural Revolution",
        content:
          "Harari calls the Agricultural Revolution 'history's biggest fraud.' Farming allowed population growth but left individual farmers working harder for a worse diet than hunter-gatherers. It also established the social hierarchies and inequality that persist today.",
      },
      {
        title: "Imagined Orders",
        content:
          "Large-scale cooperation is possible because humans create and believe in shared fictions — money is worth something because we all believe it is; nations exist because millions agree they do. These imagined orders are neither lies nor truths but powerful tools.",
      },
      {
        title: "The Scientific Revolution",
        content:
          "Starting around 1500 CE, Europeans developed a new way of thinking: admit ignorance, gather evidence, form theories, test them. Combined with imperialism and capitalism, this produced an explosion of knowledge and power that reshaped the world.",
      },
    ],
  },
  {
    slug: "the-power-of-now",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    category: "Philosophy",
    readTime: "7 min",
    coverColor: "#2a4a3a",
    rating: 4.5,
    tagline: "Liberation lives in the present moment.",
    keyIdeas: [
      "The present moment is all you ever have — the past and future exist only in the mind.",
      "The 'ego' is the incessant mental noise that creates suffering.",
      "Pain-body: accumulated emotional pain that feeds on negative thoughts.",
      "Observing your own thinking creates a space between stimulus and response.",
      "Enlightenment is not a future achievement but a present recognition.",
    ],
    summary:
      "Eckhart Tolle's spiritual guide teaches that the root of human suffering is our inability to be present. We are lost in thought — reliving the past or worrying about the future — while the present moment, the only place where life actually happens, slips by. Tolle offers practices for quieting mental noise and inhabiting the Now, leading to a profound peace that doesn't depend on external circumstances.",
    chapters: [
      {
        title: "You Are Not Your Mind",
        content:
          "The greatest obstacle to experiencing the present moment is identification with your mind. Most people are lost in thought. By observing your thoughts without judgment you realize you are not the thinker — you are the awareness behind the thoughts.",
      },
      {
        title: "The Present Moment",
        content:
          "The present moment is all there is. 'Now' is the only time anything real can happen. Whatever you do or experience is done now. To resist the present moment is to resist reality itself. Surrender to what is — not passive resignation but active acceptance.",
      },
      {
        title: "The Pain-Body",
        content:
          "The pain-body is the accumulation of old emotional pain. It feeds on negative thoughts and thrives in drama and conflict. Observing the pain-body when it arises, without feeding it with more thought, is the key to its dissolution.",
      },
      {
        title: "Relationships and Enlightenment",
        content:
          "Most relationships are ego-driven — each partner projects their needs and expectations. True presence in a relationship means bringing the stillness and peace of the Now into your connection with another person. You cannot find yourself in someone else.",
      },
    ],
  },
  {
    slug: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
    readTime: "8 min",
    coverColor: "#4a1a00",
    rating: 4.4,
    tagline: "What the wealthy teach their children about money.",
    keyIdeas: [
      "The rich don't work for money — they make money work for them.",
      "Assets put money in your pocket; liabilities take money out.",
      "Financial education is more valuable than academic education for wealth.",
      "The rat race: working harder to pay more taxes and expenses, never getting ahead.",
      "Build or buy income-generating assets before buying luxuries.",
    ],
    summary:
      "Through the contrasting money philosophies of his 'poor dad' (his educated but financially struggling father) and his 'rich dad' (his friend's entrepreneur father), Kiyosaki argues that the key to financial freedom is financial literacy. He challenges readers to stop working for money and instead build assets that generate passive income.",
    chapters: [
      {
        title: "The Rich Don't Work for Money",
        content:
          "Most people work for money out of fear — fear of not paying the rent, fear of being fired. The rich work to learn. They look for opportunities others miss because they see with financial eyes, not emotional ones. Fear and greed are the two emotional drivers that trap people in the rat race.",
      },
      {
        title: "Why Teach Financial Literacy?",
        content:
          "The most important rule: know the difference between an asset and a liability. An asset puts money in your pocket; a liability takes money out. Rich people buy assets. Poor people buy liabilities they think are assets (like a personal home). Financial statements tell the story.",
      },
      {
        title: "Mind Your Own Business",
        content:
          "Keep your day job but start building your asset column. Assets include businesses that don't require your presence, stocks, bonds, real estate, notes, and intellectual property. Once a dollar goes into your asset column, let it work to generate more.",
      },
      {
        title: "The History of Taxes and the Power of Corporations",
        content:
          "Corporations enjoy tax advantages that employees don't. The rich use legal entities to reduce taxes and protect assets. Understanding tax law and corporate structure is a crucial component of financial intelligence that is rarely taught in schools.",
      },
    ],
  },
  {
    slug: "good-to-great",
    title: "Good to Great",
    author: "Jim Collins",
    category: "Leadership",
    readTime: "9 min",
    coverColor: "#1a1a4a",
    rating: 4.6,
    tagline: "Why some companies make the leap and others don't.",
    keyIdeas: [
      "Level 5 Leadership: humble yet fiercely determined leaders drive great companies.",
      "First Who, Then What: get the right people on the bus before deciding direction.",
      "Confront the Brutal Facts while never losing faith in ultimate success (Stockdale Paradox).",
      "The Hedgehog Concept: find the one thing you can be best in the world at.",
      "Culture of Discipline: disciplined people with disciplined thought take disciplined action.",
    ],
    summary:
      "Jim Collins and his research team studied 11 companies that made the leap from good to great — and sustained it for 15+ years — and compared them with companies that didn't. The result is a set of timeless principles: Level 5 Leadership, getting the right people first, confronting reality, focusing on a single hedgehog concept, and building disciplined momentum like a flywheel.",
    chapters: [
      {
        title: "Level 5 Leadership",
        content:
          "Contrary to the celebrity CEO model, every good-to-great company had a Level 5 leader: someone who blended extreme personal humility with intense professional will. They set up successors for success, credit others for wins, and blame themselves for failures.",
      },
      {
        title: "First Who, Then What",
        content:
          "Good-to-great leaders first got the right people on the bus and the wrong people off — then figured out where to drive it. People are not your most important asset; the RIGHT people are. With the right people, motivating and managing them takes care of itself.",
      },
      {
        title: "The Hedgehog Concept",
        content:
          "Find the intersection of three circles: what you can be best in the world at, what drives your economic engine, and what you are deeply passionate about. Good-to-great companies used this concept as a simple organizing principle for all decisions.",
      },
      {
        title: "The Flywheel",
        content:
          "There is no single defining action that creates greatness. It's the cumulative result of pushing in a consistent direction — like a heavy flywheel that takes effort to move but builds unstoppable momentum. Overnight success is always preceded by years of unseen preparation.",
      },
    ],
  },
];

export function getAllBooks(): Book[] {
  return books;
}

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getBooksByCategory(category: Category): Book[] {
  return books.filter((b) => b.category === category);
}

export function getFeaturedBooks(): Book[] {
  return books.slice(0, 4);
}

export const categories: Category[] = [
  "Self-Help",
  "Business",
  "Psychology",
  "Philosophy",
  "Science",
  "Leadership",
  "Productivity",
  "Finance",
];
