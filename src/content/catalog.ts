export type Service = {
  id: string;
  name: string;
  summary: string;
  suitedFor: string;
  durationMinutes: number;
  outline: string[];
};

export type Testimonial = {
  id: string;
  category: string;
  quote: string;
  attribution: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
  paragraphs: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
};

export const services: Service[] = [
  {
    id: "one-to-one",
    name: "One-to-one coaching",
    summary:
      "A private working relationship built around Do, Decide, and Account. You leave each session with a decision, a next action, and a check-in.",
    suitedFor: "Young professionals, athletes, and anyone who already knows the goal and keeps missing the follow-through.",
    durationMinutes: 60,
    outline: [
      "Name the decision you have been circling.",
      "Cut it to one action that can be finished before the next session.",
      "Set the day you will review it, and who you will tell.",
    ],
  },
  {
    id: "executive",
    name: "Executive advisory",
    summary:
      "A sharper brief for founders and executives. The work is the decisions you are avoiding and the standard you say you hold.",
    suitedFor: "Founders, executives, and people carrying a team who need a direct outside account.",
    durationMinutes: 75,
    outline: [
      "The decision the role is avoiding.",
      "The standard you already tell the team you hold.",
      "One check, with a date, instead of another strategy document.",
    ],
  },
  {
    id: "speaking",
    name: "Speaking and workshops",
    summary:
      "The DDA framework delivered live, for rooms that need a shared language for action rather than another motivation talk.",
    suitedFor: "Companies, sporting groups, and events that want the framework, not a keynote about the coach.",
    durationMinutes: 90,
    outline: [
      "A shared language: Do, Decide, Account.",
      "One live decision from the room, not a slide of tips.",
      "A way for the group to review it after the session ends.",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    category: "Individual",
    quote:
      "I stopped collecting plans. The week had one decision, one action, and someone who asked whether I did it.",
    attribution: "Name pending confirmation",
  },
  {
    id: "t2",
    category: "Leadership",
    quote:
      "The language is simple enough to use with a team. Do, Decide, Account replaced a lot of soft talk.",
    attribution: "Name pending confirmation",
  },
  {
    id: "t3",
    category: "Book",
    quote:
      "It reads as a way to live, not as notes from a coaching session. That is the part I kept.",
    attribution: "Name pending confirmation",
  },
  {
    id: "t4",
    category: "Athlete",
    quote:
      "Training already had a plan. The missing piece was someone asking, on an ordinary Tuesday, whether the decision survived the week.",
    attribution: "Name pending confirmation",
  },
  {
    id: "t5",
    category: "Founder",
    quote:
      "I came in with five priorities. I left with one, and a date I could not slide.",
    attribution: "Name pending confirmation",
  },
  {
    id: "t6",
    category: "Workshop",
    quote:
      "The room stopped talking about motivation. People left with a decision they had said out loud.",
    attribution: "Name pending confirmation",
  },
];

export const articles: Article[] = [
  {
    slug: "what-account-actually-means",
    title: "What Account actually means",
    excerpt:
      "Account is not a mood and it is not a public scoreboard. It is a named check against a decision you already made.",
    publishedAt: "2026-08-12",
    tags: ["Account", "DDA"],
    paragraphs: [
      "Most people do not fail because they lack a goal. They fail in the gap between a decision and the next ordinary day.",
      "Account closes that gap. You name the action, you name when it will be reviewed, and you tell the truth about whether it happened.",
      "AML keeps that review human in phase one. Streaks, badges, and a score can come later. They are not required to start.",
    ],
  },
  {
    slug: "the-book-is-the-framework",
    title: "The book is the framework, not a souvenir",
    excerpt:
      "DO. DECIDE. ACCOUNT. is written as a way to run a life. Coaching is one way to practise it. The book is another.",
    publishedAt: "2026-08-04",
    tags: ["Book", "Decide"],
    paragraphs: [
      "The demo book is framed as a framework for life, not as packaging for the coaching practice.",
      "The site follows that. The book has its own page, its own path to purchase, and its own place on the home page.",
      "The Ordinary Week is a stand-in title so the shop still has a book to sell.",
    ],
  },
  {
    slug: "one-decision-for-the-week",
    title: "One decision for the week",
    excerpt:
      "A long list feels like progress. Account only works when the week is holding a single standard.",
    publishedAt: "2026-07-22",
    tags: ["Decide", "Account"],
    paragraphs: [
      "If everything is a priority, nothing can be reviewed. Decide is the cut. It is not a feeling of clarity.",
      "Pick the decision that would make the other tasks smaller. Write it in one sentence. Give it a day.",
      "The review is short on purpose. Did it happen, yes or no. The explanation can wait until the answer is honest.",
      "AML coaching uses that shape in a session. The book uses it without a session. Either way, the week only carries one.",
    ],
  },
  {
    slug: "do-is-smaller-than-the-plan",
    title: "Do is smaller than the plan",
    excerpt:
      "The action has to fit in a day you already have. A plan that needs a new life is not a start.",
    publishedAt: "2026-07-08",
    tags: ["Do"],
    paragraphs: [
      "Do is the move, not the identity. It is small enough that starting does not require a speech.",
      "If the action needs a free weekend, a new habit stack, and a better morning, it is still a plan. Cut it until it fits Tuesday.",
      "Athletes already know this in training. The session is the work. The season plan does not get you onto the track.",
      "The site keeps Do first for that reason. The framework does not open with a vision board.",
    ],
  },
  {
    slug: "what-a-first-session-is-for",
    title: "What a first session is for",
    excerpt:
      "The first hour is not a biography. It is a decision, an action, and a date to tell the truth about both.",
    publishedAt: "2026-06-18",
    tags: ["Coaching"],
    paragraphs: [
      "You do not need an account to book. You need a name, a way to be reached, the service, and a preferred date.",
      "The session is private. One-to-one coaching is an hour. Executive advisory is longer because the decision usually involves other people.",
      "You should leave with one next action. If you leave with a new framework diagram and no date, the session missed.",
      "Payment is not taken on this build. The request is saved so AML can confirm it. A confirmed appointment is a later step.",
    ],
  },
  {
    slug: "a-room-needs-a-shared-language",
    title: "A room needs a shared language",
    excerpt:
      "Speaking and workshops are for groups that will use Do, Decide, and Account after the hour ends.",
    publishedAt: "2026-06-02",
    tags: ["Speaking", "DDA"],
    paragraphs: [
      "A keynote about the coach is not the offer. The offer is a language the team can reuse on Monday.",
      "The useful room leaves with one decision that belonged to them, not a list of quotes.",
      "Companies, sporting groups, and events can ask for this through the contact form. Say the room, the date, and whether you want the framework or a private advisory brief.",
      "Workshops are ninety minutes in the current service list. The length is a guide, not a published fee.",
    ],
  },
];

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "Draft for review against the Australian Privacy Act.",
    paragraphs: [
      "AML collects a name, email, and phone number when you book, buy, subscribe, or send a message. That information is used to deliver the session, the book, or the reply you asked for.",
      "It is not sold. Access is limited to AML and the tools that process the booking, payment, or email.",
      "How long records are kept is still an open question. This page will be updated when a retention period is confirmed.",
    ],
  },
  {
    slug: "terms",
    title: "Terms and Conditions",
    summary: "Draft site terms.",
    paragraphs: [
      "The website describes AML's coaching, the book, and published writing. Booking a session or buying the book creates a separate agreement covered by the booking terms and refund policy.",
      "Content on the site is owned by AML unless a credit says otherwise.",
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    summary: "Draft. Analytics is planned, not switched on.",
    paragraphs: [
      "Phase 1 can run without non-essential cookies. When Google Analytics is added, this page will name the cookies and how to refuse them.",
    ],
  },
  {
    slug: "booking-terms",
    title: "Booking Terms",
    summary: "Draft rules for a coaching booking made without an account.",
    paragraphs: [
      "A booking asks only for the details needed to confirm the session: name, email, phone, service, and a preferred time.",
      "You do not create an account. A confirmation is sent after the request is accepted. Payment is taken through Stripe or PayPal once those accounts are connected.",
    ],
  },
  {
    slug: "refunds",
    title: "Refund Policy",
    summary: "Draft. Final wording still to be confirmed.",
    paragraphs: [
      "Coaching cancellations and book refunds will follow the policy confirmed before launch. Until then, no live charges are taken on this site.",
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    summary: "Coaching is not medical, legal, or financial advice.",
    paragraphs: [
      "AML coaching and the book are for accountability and performance. They are not a substitute for medical, psychological, legal, or financial advice.",
    ],
  },
  {
    slug: "copyright",
    title: "Copyright",
    summary: "Draft ownership statement.",
    paragraphs: [
      "The DDA framework language, site copy, and the book DO. DECIDE. ACCOUNT. are owned by AML unless otherwise credited. Do not reproduce them without permission.",
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    summary: "Target: WCAG-oriented pages, keyboard access, and readable type.",
    paragraphs: [
      "The site is built as normal HTML with visible labels, keyboard access, and colour that is not the only signal. If a page blocks you, use the contact form and name the page.",
    ],
  },
];

export const coachingFaqs = [
  {
    q: "Do I need an account?",
    a: "No. Phase 1 booking is a guest checkout. Accounts are a later module.",
  },
  {
    q: "Why is there no price on this page?",
    a: "The service cards go from a plain description to a booking request. Price is not printed on the marketing page.",
  },
  {
    q: "Who is coaching for?",
    a: "People who want a direct account against a decision: young professionals, executives, founders, and athletes. The card on each service says who it suits.",
  },
];

export const bookFaqs = [
  {
    q: "Is the book only for coaching clients?",
    a: "No. The book is the framework for a life. Coaching is one way to practise it.",
  },
  {
    q: "Can I pre-order without an account?",
    a: "Yes. The same guest checkout used for a session can take a book order.",
  },
  {
    q: "When does it come out?",
    a: "The date on record is 26 September 2026. The launch city has not been confirmed, so it is not printed as fact.",
  },
  {
    q: "Will this page charge my card?",
    a: "No. Checkout records the order request. Stripe and PayPal are not connected on this build.",
  },
];

export const bookChapters = [
  {
    title: "Do",
    text: "The action, cut small enough to start on a day you already have.",
  },
  {
    title: "Decide",
    text: "The standard you will keep. One. The rest of the list waits.",
  },
  {
    title: "Account",
    text: "A named review. You say whether the decision happened.",
  },
  {
    title: "The ordinary week",
    text: "How the three words survive a Tuesday, not only a launch day.",
  },
];

export const siteFaqs = [
  {
    q: "Where is AML based?",
    a: "The practice is in the ACT. The book launch city is still unconfirmed.",
  },
  {
    q: "Can I read the journal without booking?",
    a: "Yes. The notes are public. They are seed copy for this demo.",
  },
  {
    q: "How do I ask about speaking?",
    a: "Use the contact form. Name the room, the date, and whether you want the framework or a private brief.",
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getService(id: string) {
  return services.find((service) => service.id === id);
}

export function getLegal(slug: string) {
  return legalPages.find((page) => page.slug === slug);
}
