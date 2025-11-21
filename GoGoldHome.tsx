import React, { useState } from "react";

// -----------------------------------------------------------------------------
// Go Gold Studios Mockup Homepage
// Design intent: mobile-first, theatrical, and modern using gold + deep navy +
// spotlight purples. Built as a single-page layout with modular sub-components.
// TODO: Swap placeholder background media, carousel items, and testimonials with
// final assets. Update social URLs and embedded map once available.
// Integration hint: drop into a Next.js page or route, ensure Tailwind theme
// includes brand colors (e.g., gold #F4C542) if you prefer custom tokens.
// -----------------------------------------------------------------------------

const navLinks = [
  "Home",
  "Classes",
  "Upcoming Shows",
  "Past Performances",
  "Contact",
  "Policies",
];

const pillars = [
  { title: "Small Classes, Big Moments", icon: "✨" },
  { title: "Professional-Level Productions", icon: "🎭" },
  { title: "Supportive, Family-Friendly Environment", icon: "🤝" },
  { title: "Perfect for Ages 6–18", icon: "⭐" },
];

const classOptions = [
  {
    ageRange: "Ages 6–10",
    description:
      "Foundational classes focused on curiosity, rhythm, and playful stagecraft.",
    bullets: ["Intro vocals", "Creative movement", "Stage confidence"],
  },
  {
    ageRange: "Ages 10–18",
    description:
      "Advanced ensembles that dive into character work, choreography, and vocals.",
    bullets: ["Audition coaching", "Scene study", "Performance masterclasses"],
  },
];

const mediaItems = [
  { type: "photo", label: "Performance Highlight" },
  { type: "video", label: "Showreel Clip" },
  { type: "photo", label: "Dress Rehearsal" },
  { type: "video", label: "Behind the Scenes" },
];

const testimonials = [
  {
    quote:
      "My daughter found her voice here—the teachers truly celebrate every kid.",
    author: "Parent of Performer, Age 9",
  },
  {
    quote:
      "Go Gold feels like a second family. The productions rival professional shows.",
    author: "Parent of Performer, Age 14",
  },
  {
    quote:
      "The supportive environment gave our son the confidence to audition anywhere.",
    author: "Parent of Performer, Age 11",
  },
];

const SectionIntro = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) => (
  <div className="space-y-3 text-center md:text-left">
    {eyebrow && (
      <p className="text-sm uppercase tracking-[0.2em] text-[#F4C542]">
        {eyebrow}
      </p>
    )}
    <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
    {subtitle && (
      <p className="text-base text-[#F9F5EE]/80 md:text-lg">{subtitle}</p>
    )}
  </div>
);

const HeroSection = () => (
  <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden rounded-3xl bg-[#050816] px-6 py-24 text-center md:px-12 md:text-left lg:min-h-[85vh]">
    {/* TODO: Replace with actual hero video or image */}
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#0B1020] to-[#1B1F36]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,111,242,0.35),_transparent_60%)]" />
      <div className="absolute inset-0 opacity-30">
        <div className="h-full w-full bg-[url('/placeholder-stage.jpg')] bg-cover bg-center" />
      </div>
    </div>
    <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center space-y-6 md:items-start">
      <p className="text-sm uppercase tracking-[0.35em] text-[#F4C542]">
        Musical Theatre for Kids & Teens
      </p>
      <h1 className="text-4xl font-semibold text-white sm:text-5xl">
        Bring Your Passion to the Stage
      </h1>
      <p className="text-lg text-[#F9F5EE]/85">
        Discover a studio where creativity sparkles, skills grow, and every
        performer feels seen. Explore classes, join productions, and step into
        the spotlight with confidence.
      </p>
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <button className="w-full rounded-full bg-[#F4C542] px-6 py-3 text-base font-semibold text-[#0B1020] transition hover:bg-[#ffd970] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C542]">
          View Classes
        </button>
        <button className="w-full rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Join the Next Show
        </button>
      </div>
      <p className="text-sm text-[#F9F5EE]/70">Located in Caldwell, Idaho</p>
    </div>
  </section>
);

const WhyGoGold = () => (
  <section className="space-y-8 rounded-3xl bg-white/5 px-6 py-12 shadow-[0_40px_120px_rgba(5,8,22,0.55)] md:px-10">
    <SectionIntro
      eyebrow="Why Go Gold?"
      title="A Safe, Magical Space to Grow"
      subtitle="We nurture confidence, creativity, and teamwork through immersive theatre experiences and supportive mentorship."
    />
    <div className="grid gap-4 md:grid-cols-2">
      {pillars.map((pillar) => (
        <div
          key={pillar.title}
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B1020]/60 px-4 py-4 text-left"
        >
          <span className="text-2xl" aria-hidden>
            {pillar.icon}
          </span>
          <p className="text-base text-[#F9F5EE]">{pillar.title}</p>
        </div>
      ))}
    </div>
  </section>
);

const ClassCard = ({
  ageRange,
  description,
  bullets,
}: (typeof classOptions)[number]) => (
  <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-[#050816]/70 p-6">
    <div>
      <h3 className="text-2xl font-semibold text-white">{ageRange}</h3>
      <p className="mt-2 text-sm text-[#F9F5EE]/80">{description}</p>
    </div>
    <ul className="space-y-2 text-sm text-[#F9F5EE]/80">
      {bullets.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-[2px] inline-block h-2 w-2 rounded-full bg-[#F4C542]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
    <button className="mt-auto w-fit rounded-full border border-[#F4C542]/60 px-4 py-2 text-sm font-semibold text-[#F4C542] transition hover:border-[#F4C542] hover:text-[#ffd970]">
      Learn more
    </button>
  </div>
);

const ClassesSection = () => (
  <section className="space-y-10 rounded-3xl bg-[#0B1020]/70 px-6 py-12 md:px-10">
    <SectionIntro
      eyebrow="Classes Overview"
      title="Classes for Every Young Performer"
      subtitle="From first-timers to seasoned stage kids."
    />
    <div className="grid gap-6 md:grid-cols-2">
      {classOptions.map((card) => (
        <ClassCard key={card.ageRange} {...card} />
      ))}
    </div>
  </section>
);

const ProductionCard = () => (
  <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1B1F36] to-[#050816] px-6 py-12 md:px-10">
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="space-y-4">
        <SectionIntro
          eyebrow="Now Casting"
          title="Upcoming Show: // TODO: Replace with show title"
          subtitle="Spring Session • March 15 – May 20"
        />
        <p className="text-base text-[#F9F5EE]/80">
          // TODO: Replace with actual show name and description. Share the magic
          of a beloved musical, complete with choreography, vocal coaching, and
          full staging in a professional theatre setting.
        </p>
      </div>
      <button className="w-full rounded-2xl bg-[#F4C542] px-6 py-4 text-base font-semibold text-[#050816] transition hover:bg-[#ffd970] md:w-auto">
        Join the Cast
      </button>
    </div>
  </section>
);

const MediaCarousel = () => (
  <section className="space-y-6 rounded-3xl bg-white/5 px-6 py-12 md:px-10">
    <SectionIntro
      eyebrow="Photos & Videos"
      title="Stage Moments in Motion"
      subtitle="See our past performances and rehearsals."
    />
    <div className="flex gap-4 overflow-x-auto scroll-smooth px-1 pb-4 pt-2 [scrollbar-width:none] sm:snap-x sm:snap-mandatory">
      {mediaItems.map((item, idx) => (
        <div
          key={`${item.type}-${idx}`}
          className="relative h-64 w-40 flex-shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020]"
        >
          {/* TODO: Replace placeholders with real media thumbnails */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent" />
          <div className="flex h-full items-center justify-center text-white/70">
            {item.type === "video" ? "▶︎" : "📸"}
          </div>
          <div className="absolute bottom-3 left-3 right-3 text-xs text-white/80">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Testimonials = () => (
  <section className="space-y-8 rounded-3xl bg-[#050816]/70 px-6 py-12 md:px-10">
    <SectionIntro
      eyebrow="Testimonials"
      title="What Families Are Saying"
      subtitle="Warm words from our community."
    />
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((item) => (
        <figure
          key={item.quote}
          className="rounded-3xl border border-white/10 bg-[#0B1020] p-6"
        >
          <blockquote className="text-base text-white/80">
            “{item.quote}”
          </blockquote>
          <figcaption className="mt-4 text-sm text-[#F4C542]">
            {item.author}
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
);

const InfoSection = () => (
  <section className="space-y-6 rounded-3xl border border-white/10 bg-[#0B1020]/80 px-6 py-12 md:px-10">
    <SectionIntro
      eyebrow="Practical Info"
      title="Located in Caldwell, Idaho"
      subtitle="Safety-first check-ins, parent lounge space, and a welcoming lobby for every rehearsal."
    />
    <p className="text-base text-[#F9F5EE]/80">
      Our studio prioritizes secure drop-offs, clear communication, and a
      family-friendly environment. Staff members guide every performer from
      arrival to curtain call so you can relax and enjoy the show.
    </p>
    <div className="flex flex-col gap-3 sm:flex-row">
      <button className="w-full rounded-2xl border border-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:border-white sm:w-auto">
        View on Map
      </button>
      <button className="w-full rounded-2xl border border-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:border-white sm:w-auto">
        Download Policies
      </button>
    </div>
  </section>
);

const CTABanner = () => (
  <section className="rounded-3xl bg-[#F4C542] px-6 py-10 text-center text-[#050816] md:px-10">
    <p className="text-sm uppercase tracking-[0.35em]">Ready to Go Gold?</p>
    <h3 className="mt-3 text-3xl font-semibold">
      Join our next session and help your performer shine under the lights.
    </h3>
    <button className="mt-6 w-full rounded-full bg-[#050816] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#1B1F36] md:w-auto">
      View Classes & Register
    </button>
  </section>
);

const FooterSection = () => (
  <footer className="space-y-6 rounded-3xl border border-white/10 bg-[#050816]/80 px-6 py-12 text-center text-sm text-white/70 md:px-10">
    <div>
      <p className="text-lg font-semibold text-white">Go Gold Studios</p>
      <p className="text-sm text-white/60">Musical theatre for kids & teens.</p>
    </div>
    <div className="space-y-2">
      <p>Email: gogoldstudios@gmail.com</p>
      <div className="flex justify-center gap-3 text-white">
        {/* TODO: Replace with actual social links */}
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
          aria-label="Instagram"
        >
          IG
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
          aria-label="Facebook"
        >
          FB
        </a>
        <a
          href="#"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
          aria-label="YouTube"
        >
          YT
        </a>
      </div>
    </div>
    <p>© 2023 Go Gold Studios. All rights reserved.</p>
  </footer>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-4 z-20 mx-auto w-full max-w-5xl rounded-full border border-white/10 bg-[#050816]/80 px-4 py-3 backdrop-blur">
      <div className="flex items-center justify-between">
        <a
          href="#"
          className="text-base font-semibold text-[#F4C542] md:text-lg"
          aria-label="Go Gold Studios logo"
        >
          Go Gold Studios
        </a>
        <nav className="hidden gap-6 text-sm text-white/80 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="transition hover:text-white"
              aria-label={link}
            >
              {link}
            </a>
          ))}
        </nav>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation"
        >
          <span className="sr-only">Open menu</span>
          ☰
        </button>
      </div>
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#050816]/95 px-8 py-16 text-center"
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-2xl text-white"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            ×
          </button>
          <div className="mt-10 flex flex-col gap-6 text-lg text-white">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="transition hover:text-[#F4C542]"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

const GoGoldHome: React.FC = () => (
  <main className="bg-[#050816] px-4 py-6 text-white sm:px-6 lg:px-10">
    <div className="mx-auto flex max-w-5xl flex-col gap-10 pb-16">
      <Header />
      <HeroSection />
      <WhyGoGold />
      <ClassesSection />
      <ProductionCard />
      <MediaCarousel />
      <Testimonials />
      <InfoSection />
      <CTABanner />
      <FooterSection />
    </div>
  </main>
);

export default GoGoldHome;
