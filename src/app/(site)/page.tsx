import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { articles, services, testimonials } from "@/content/catalog";

const lanes = [
  { word: "Do", tone: "text-do", bar: "bg-do", text: "Name the action. Make it small enough to start." },
  { word: "Decide", tone: "text-decide", bar: "bg-decide", text: "Cut the list. Keep one standard." },
  { word: "Account", tone: "text-account", bar: "bg-account", text: "Review the decision. Tell the truth about it." },
];

const ticker = ["Body", "Mind", "Life", "Do", "Decide", "Account", "Book a session"];

const story = [
  {
    title: "Body",
    text: "Move. Train. Keep a physique you can trust on an ordinary Tuesday.",
    src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1400&q=80",
    alt: "Runner training outdoors at sunrise",
  },
  {
    title: "Mind",
    text: "Quiet the noise. A strong body without a settled mind is only half the work.",
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80",
    alt: "Person meditating in a calm outdoor setting",
  },
  {
    title: "Life",
    text: "Hold the week together. One decision, one action, one honest review.",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80",
    alt: "Sunlight through a calm forest",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative mx-auto grid min-h-[calc(100vh-5.5rem)] max-w-6xl items-end gap-12 px-5 pt-10 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="kicker rise-1">AML · Body · Mind · Life</p>
          <h1 className="display mt-5 text-[16vw] sm:text-8xl lg:text-[6.6rem]">
            <span className="mask-line"><span>Healthy body.</span></span>
            <span className="mask-line"><span>Healthy mind.</span></span>
            <span className="mask-line"><span>Healthy life.</span></span>
          </h1>
          <p className="rise-3 mt-8 max-w-xl text-lg leading-8 text-muted">
            AML is a coaching practice for people who want physique, mental health, and the rest of the week to sit in the same story. The demo book carries the framework. The session is where it gets specific.
          </p>
          <div className="rise-4 mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/booking" className="btn btn-do">
              Book a session <span aria-hidden>→</span>
            </Link>
            <Link href="/book" className="btn btn-ghost">
              The demo book
            </Link>
          </div>
        </div>
        <figure className="hero-photo rise-2 lg:col-span-6">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1600&q=80"
            alt="Person in a calm outdoor stretch, body and mind together"
          />
          <figcaption className="hero-caption">
            <p className="kicker">The story</p>
            <p className="mt-2 text-sm leading-6">Calm colours. Real movement. A site you can read in one look.</p>
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker">What this site is</p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">A story you can see.</h2>
          </div>
        </div>
        <div className="life-grid mt-10">
          {story.map((item) => (
            <article key={item.title} className="life-card">
              <img src={item.src} alt={item.alt} />
              <div className="life-copy">
                <p className="display text-4xl">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-end gap-8 px-5 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">The framework</p>
          <h2 className="display mt-3 text-6xl">Do. Decide. Account.</h2>
          <p className="mt-5 max-w-md leading-7 text-muted">
            Three words for the week. Coaching uses them in the room. The demo book uses them on the page.
          </p>
        </div>
        <ol className="grid gap-3 lg:col-span-7">
          {lanes.map((lane, index) => (
            <li key={lane.word} className="lane p-5" style={{ animationDelay: `${0.2 + index * 0.08}s` }}>
              <i className={lane.bar} />
              <div className="flex items-end justify-between gap-4">
                <p className={`display text-5xl ${lane.tone}`}>{lane.word}</p>
                <p className="text-xs text-faint">0{index + 1}</p>
              </div>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{lane.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="ticker" aria-hidden>
        <div className="ticker-track py-4">
          {[0, 1].map((copy) => (
            <p key={copy} className="display flex gap-10 pr-10 text-5xl text-ink/75">
              {ticker.map((word) => (
                <span key={`${copy}-${word}`} className="flex items-center gap-10">
                  {word}
                  <span className="inline-block h-2 w-2 bg-do" />
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker">Coaching</p>
            <h2 className="display mt-3 text-6xl sm:text-7xl">Plain offers.</h2>
          </div>
          <Link href="/coaching" className="nav-link hidden sm:inline">
            All services
          </Link>
        </div>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {services.map((service, index) => (
            <article key={service.id} className="service-row grid gap-4 py-8 md:grid-cols-12 md:items-center">
              <p className="display text-3xl text-faint md:col-span-1">0{index + 1}</p>
              <div className="md:col-span-4">
                <h3 className="text-2xl font-semibold">
                <Link href={`/coaching/${service.id}`}>{service.name}</Link>
              </h3>
                <p className="mt-1 text-xs tracking-[0.16em] text-faint uppercase">{service.durationMinutes} minutes</p>
              </div>
              <p className="text-sm leading-6 text-muted md:col-span-5">{service.summary}</p>
              <Link href="/booking" className="btn btn-ghost md:col-span-2">
                Book
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-8 lg:grid-cols-2 lg:py-16">
        <div className="cover-stage">
          <div className="cover mx-auto w-64 border border-line bg-panel p-7">
            <p className="kicker">Demo book</p>
            <p className="display mt-10 text-6xl">
              The<br />Ordinary<br />Week.
            </p>
            <div className="dda-stripe mt-10" />
            <p className="mt-4 text-xs text-muted">A stand-in title for this build. Not a client manuscript.</p>
          </div>
        </div>
        <div>
          <p className="kicker">The book</p>
          <h2 className="display mt-3 text-6xl sm:text-7xl">A demo you can sell</h2>
          <p className="mt-5 max-w-md leading-8 text-muted">
            The Ordinary Week is a sample book so the site can still sell a title. It carries Do, Decide, Account. It is not a client&apos;s published work.
          </p>
          <Link href="/book" className="btn btn-ink mt-8">
            Open the book page <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-panel-2/70">
        <div className="mx-auto grid max-w-6xl gap-px bg-line md:grid-cols-3">
          {testimonials.slice(0, 3).map((item) => (
            <blockquote key={item.id} className="bg-field p-8 transition-colors duration-500 hover:bg-panel">
              <p className="kicker text-account">{item.category}</p>
              <p className="mt-6 text-xl leading-8">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-8 text-sm text-faint">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="kicker">Journal</p>
            <h2 className="display mt-3 text-6xl sm:text-7xl">Notes.</h2>
          </div>
          <Link href="/blog" className="nav-link hidden sm:inline">
            All notes
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {articles.slice(0, 3).map((article) => (
            <li key={article.slug} className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline">
              <time className="text-sm text-faint md:col-span-3" dateTime={article.publishedAt}>
                {article.publishedAt}
              </time>
              <div className="md:col-span-9">
                <Link href={`/blog/${article.slug}`} className="text-2xl font-semibold">
                  {article.title}
                </Link>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{article.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="border border-line bg-panel p-8 sm:p-12">
          <p className="kicker">The DDA Weekly</p>
          <h2 className="display mt-3 text-6xl sm:text-7xl">One note. No account.</h2>
          <p className="mt-4 max-w-lg text-muted">Accountability, once a week. The form confirms here. It does not pretend an email has already gone out.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
