/**
 * Information architecture for AML.
 * Phase 1 is the public website plus a locked admin preview.
 * Accounts, courses, community, podcast, and gamification stay out of the route tree
 * until the client re-approves them. The weekly reports flag those as scope risk.
 */
export const phaseOneRoutes = [
  { path: "/", name: "Home", requirement: "FR1 FR2 FR3 FR5" },
  { path: "/dda", name: "DDA framework", requirement: "FR4" },
  { path: "/coaching", name: "Coaching and advisory", requirement: "FR6" },
  { path: "/coaching/[id]", name: "Service detail", requirement: "FR6" },
  { path: "/stories", name: "Stories", requirement: "Testimonials" },
  { path: "/faq", name: "Questions", requirement: "FR6 FR9" },
  { path: "/book", name: "Book", requirement: "FR9 FR13" },
  { path: "/booking", name: "Booking and checkout", requirement: "FR7 FR14" },
  { path: "/blog", name: "Journal", requirement: "FR11" },
  { path: "/about", name: "About", requirement: "FR8" },
  { path: "/contact", name: "Contact", requirement: "US-A contact path" },
  { path: "/legal/[slug]", name: "Legal", requirement: "FR21" },
] as const;

export const adminRoutes = [
  { path: "/admin", name: "Overview" },
  { path: "/admin/bookings", name: "Bookings" },
  { path: "/admin/articles", name: "Articles" },
  { path: "/admin/testimonials", name: "Testimonials" },
] as const;

export const deferredModules = [
  "Client accounts and 2FA",
  "Courses",
  "Community / accountability partner",
  "Podcast",
  "Merchandise",
  "Gamification (streaks, badges, leaderboards)",
  "Messaging",
  "Optional later connection to a DDA app",
] as const;
