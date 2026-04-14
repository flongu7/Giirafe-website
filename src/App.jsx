import { useEffect, useRef, useState } from "react";

const marqueeItems = [
  "Personnel",
  "Reservations",
  "HACCP",
  "Stocks",
  "Finance",
  "Business Insights",
  "Operational AI Assistant",
  "Multi-location",
];

const coreCards = [
  {
    title: "Run operations from one live workspace",
    description:
      "Scheduling, daily execution and compliance move inside the same operating layer.",
  },
  {
    title: "Connect demand to service execution",
    description:
      "Reservations no longer sit in a silo. They inform the floor, the team and the day.",
  },
  {
    title: "Read the business as it happens",
    description:
      "Stock, margins, costs and restaurant visibility stay connected to real operations.",
  },
];

const connectorCards = [
  {
    title: "Shared data layer",
    description:
      "Personnel, reservations, HACCP, stocks and finance stay aligned in one system.",
  },
  {
    title: "Operational AI copilot",
    description:
      "Giirafe helps teams navigate the platform, launch actions and support decisions faster.",
  },
  {
    title: "Built for growing groups",
    description:
      "Standardize execution across locations without losing day-to-day clarity on each venue.",
  },
];

const stories = [
  {
    kicker: "Reservations",
    title: "Fill the room with better service flow.",
    description:
      "Bring reservations into the same operational picture the team already uses to run service.",
    visual: "reservations",
  },
  {
    kicker: "Personnel",
    title: "Give managers a cleaner operating command center.",
    description:
      "Scheduling, team coverage and task visibility live together, so the day starts sharper.",
    visual: "personnel",
  },
  {
    kicker: "HACCP",
    title: "Keep compliance visible, structured and easier to maintain.",
    description:
      "Move checks, routines and operational discipline out of scattered processes and into one workflow.",
    visual: "haccp",
  },
  {
    kicker: "Stocks",
    title: "Spot stock pressure and avoidable losses earlier.",
    description:
      "Keep inventory movement, product issues and purchasing signals closer to day-to-day execution.",
    visual: "stocks",
  },
  {
    kicker: "Finance + Business Insights",
    title: "Read margins, costs and performance in the same place.",
    description:
      "The business view stops lagging behind the floor when finance and operations share one platform.",
    visual: "finance",
  },
];

const sectionIcons = [
  { id: "top", label: "Home", icon: "/giirafe_icon.png", isImage: true },
  { id: "platform", label: "Platform", icon: "⌂" },
  { id: "connected", label: "Connected", icon: "◎" },
  { id: "stories", label: "Stories", icon: "◍" },
  { id: "contact", label: "Contact", icon: "✦" },
];

const busts = ["Athena", "Apollo", "Artemis"];

const phoneCountries = [
  { code: "FR", name: "France", flag: "🇫🇷", dialCode: "+33", placeholder: "6 12 34 56 78" },
  { code: "BE", name: "Belgium", flag: "🇧🇪", dialCode: "+32", placeholder: "470 12 34 56" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭", dialCode: "+41", placeholder: "78 123 45 67" },
  { code: "ES", name: "Spain", flag: "🇪🇸", dialCode: "+34", placeholder: "612 34 56 78" },
  { code: "IT", name: "Italy", flag: "🇮🇹", dialCode: "+39", placeholder: "312 345 6789" },
  { code: "PT", name: "Portugal", flag: "🇵🇹", dialCode: "+351", placeholder: "912 345 678" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44", placeholder: "7700 900123" },
  { code: "US", name: "United States", flag: "🇺🇸", dialCode: "+1", placeholder: "(201) 555-0123" },
];

const defaultPhoneCountry = phoneCountries[0];
const navLinks = sectionIcons.map(({ id, label }) => ({ id, label }));
const loginHref = "https://app.giirafe.com";

function SectionHeader({ eyebrow, title, copy }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <span className="eyebrow-pill">{eyebrow}</span>
      <h2 className="title-gradient mt-5 text-4xl leading-[0.92] font-semibold tracking-[-0.07em] md:text-6xl">
        {title}
      </h2>
      {copy ? (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
          {copy}
        </p>
      ) : null}
    </div>
  );
}

function DemoButton({ href = "#contact", className = "" }) {
  return (
    <a
      href={href}
      className={`giirafe-solid-button px-5 py-2.5 text-sm font-semibold ${className}`.trim()}
    >
      <span className="giirafe-solid-button__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
          <path
            d="M8 3.25V12.75M3.25 8H12.75"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>Book a demo</span>
    </a>
  );
}

function SelectChevron({ className = "" }) {
  return (
    <span
      className={`pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 ${className}`.trim()}
      aria-hidden="true"
    >
      <svg viewBox="0 0 12 12" fill="none" className="h-3.5 w-3.5">
        <path
          d="M3 4.5L6 7.5L9 4.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function HeroPreview() {
  return (
    <div className="dark-card relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-slate-950 p-3 shadow-[0_40px_120px_rgba(15,23,42,0.24)]">
      <div className="pointer-events-none absolute inset-x-6 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(255,247,236,0.5),transparent_66%)]" />
      <div className="hero-preview-screen relative overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-[linear-gradient(180deg,#10241c_0%,#08130f_100%)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-[linear-gradient(180deg,rgba(8,19,15,0.1),transparent)]" />
        <img
          src="/giirafe-dashboard-preview.png"
          alt="Giirafe application dashboard preview"
          className="hero-preview-image block w-full h-auto object-contain object-top"
          loading="eager"
        />
      </div>
    </div>
  );
}

function StoryVisual({ type }) {
  if (type === "reservations") {
    return (
      <div className="dark-card app-dark-shell rounded-[1.9rem] border p-4 text-white">
        <div className="app-dark-inner rounded-[1.5rem] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Reservation flow</p>
            <span className="text-xs text-white/[0.45]">Tonight</span>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-[1fr_0.9fr]">
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className={`aspect-square rounded-2xl border ${
                    index === 2 || index === 6 || index === 9
                      ? "border-[#8f7b35]/70 bg-[#3b3526]"
                      : index === 4 || index === 7
                        ? "border-[#477b6e] bg-[#22363e]"
                        : "border-[rgba(117,128,151,0.22)] bg-[#141b2f]"
                  }`}
                />
              ))}
            </div>
            <div className="space-y-3">
              {[
                ["18:30", "Main room", "6 guests"],
                ["19:00", "Window table", "4 guests"],
                ["19:45", "Waiting list", "3 parties"],
              ].map(([time, zone, covers]) => (
                <div
                  key={time}
                  className="app-dark-slot rounded-2xl px-4 py-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{time}</span>
                    <span className="text-xs text-white/[0.45]">{covers}</span>
                  </div>
                  <p className="mt-1 text-sm text-white/[0.58]">{zone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "personnel") {
    return (
      <div className="glass-card app-light-shell rounded-[1.9rem] border p-4 backdrop-blur-xl">
        <div className="app-light-inner grid gap-3 rounded-[1.5rem] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-950">Team schedule</p>
            <span className="text-xs text-[color:var(--app-light-muted)]">Week 15</span>
          </div>
          <div className="grid gap-2">
            {[
              ["Alice", "11:00 - 18:00", "Floor"],
              ["Marco", "12:00 - 20:00", "Kitchen"],
              ["Lea", "17:00 - 23:30", "Service"],
              ["Nina", "18:00 - 23:00", "Bar"],
            ].map(([name, shift, team]) => (
              <div
                key={name}
                className="app-light-row flex items-center justify-between rounded-2xl px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-950">{name}</p>
                  <p className="text-xs text-[color:var(--app-light-muted)]">{team}</p>
                </div>
                <span className="app-shift-pill rounded-full px-3 py-1 text-xs">
                  {shift}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "haccp") {
    return (
      <div className="dark-card app-dark-shell rounded-[1.9rem] border p-4 text-white">
        <div className="app-dark-inner grid gap-3 rounded-[1.5rem] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">HACCP controls</p>
            <span className="app-status-pill app-status-pill--ok">
              91% completed
            </span>
          </div>
          {[
            ["Cold storage temperature", "Completed", "ok"],
            ["Oil change verification", "Pending", "pending"],
            ["Cleaning close checklist", "Completed", "ok"],
            ["Traceability upload", "Review", "review"],
          ].map(([item, status, tone]) => (
            <div
              key={item}
              className="app-dark-slot flex items-center justify-between rounded-2xl px-4 py-3"
            >
              <span className="text-sm text-white/[0.78]">{item}</span>
              <span
                className={`app-status-pill ${
                  tone === "ok"
                    ? "app-status-pill--ok"
                    : tone === "pending"
                      ? "app-status-pill--pending"
                      : "app-status-pill--review"
                }`}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "stocks") {
    return (
      <div className="glass-card app-light-shell rounded-[1.9rem] border p-4 backdrop-blur-xl">
        <div className="app-light-inner rounded-[1.5rem] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-950">Stock pressure</p>
            <span className="text-xs text-[color:var(--app-light-muted)]">Live inventory signals</span>
          </div>
          <div className="mt-4 space-y-3">
            {[
              ["House wine", "Low stock", "18 units"],
              ["Burger buns", "Reorder soon", "24 units"],
              ["Olive oil", "Stable", "52 units"],
            ].map(([item, alert, qty]) => (
              <div
                key={item}
                className="app-light-row flex items-center justify-between rounded-2xl px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-950">{item}</p>
                  <p className="text-xs text-[color:var(--app-light-muted)]">{alert}</p>
                </div>
                <span className="app-light-pill rounded-full px-3 py-1 text-xs font-medium">
                  {qty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dark-card app-dark-shell rounded-[1.9rem] border p-4 text-white">
      <div className="app-dark-inner grid gap-3 rounded-[1.5rem] p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Business view</p>
          <span className="text-xs text-white/[0.45]">Today vs target</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            ["Revenue", "EUR 18.4k"],
            ["Food cost", "28.1%"],
            ["Labor", "22.8%"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="app-dark-slot rounded-2xl p-4"
            >
              <p className="text-xs text-white/[0.45]">{label}</p>
              <p className="heading-font mt-3 text-2xl tracking-[-0.05em] text-white">
                {value}
              </p>
            </div>
          ))}
        </div>
        <div className="app-dark-slot rounded-2xl p-4">
          <div className="flex items-end gap-2">
            {[44, 61, 55, 76, 72, 89, 85].map((height, index) => (
              <div key={`${height}-${index}`} className="flex-1">
                <div
                  className={`rounded-t-2xl ${
                    index === 6
                      ? "bg-[linear-gradient(180deg,#b8d38f,#edf6dc)]"
                      : "bg-[linear-gradient(180deg,#0b6f4d,#4ab987)]"
                  }`}
                  style={{ height: `${height}px` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatingNav() {
  const scrollToContact = (event) => {
    event.preventDefault();
    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    const y = contactSection.getBoundingClientRect().top + window.scrollY - 34;
    window.history.replaceState(null, "", "#contact");
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="floating-nav fixed bottom-3 left-1/2 z-40 hidden w-[min(1340px,calc(100vw-1rem))] -translate-x-1/2 items-center justify-between gap-3 rounded-xl border border-white/22 bg-[linear-gradient(135deg,rgba(255,255,255,0.26),rgba(255,255,255,0.08))] px-3 py-2 text-white/88 shadow-[0_22px_70px_rgba(2,6,23,0.48)] backdrop-blur-2xl md:flex md:rounded-2xl md:px-5">
      <div className="flex items-center gap-2">
        {sectionIcons.map((item) => (
          <div key={item.id} className="floating-nav-item">
            <span className="floating-tooltip">{item.label}</span>
            <a
              href={`#${item.id}`}
              className="floating-nav-icon"
              aria-label={item.label}
            >
              {item.isImage ? (
                <img src={item.icon} alt={item.label} className="floating-icon-image" />
              ) : (
                item.icon
              )}
            </a>
          </div>
        ))}
      </div>

      <nav className="flex items-center gap-2 md:gap-5 text-xs md:text-sm">
        <a href="#contact" className="floating-link" onClick={scrollToContact}>
          Contact
        </a>
        <a
          href={loginHref}
          className="floating-login"
        >
          Start
        </a>
      </nav>
    </div>
  );
}

function MobileHeader({ isMenuOpen, onClose, onToggle }) {
  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-50 md:hidden"
        style={{ paddingTop: "max(0.85rem, env(safe-area-inset-top))" }}
      >
        <div className="relative mx-auto flex w-full max-w-[1280px] items-center justify-center px-4">
          <a href="#top" onClick={onClose} className="relative z-10 inline-flex items-center">
            <div className="giirafe-brand-link giirafe-brand-link--static">
              <img
                src="/Giirafe%20full.png"
                alt="Giirafe"
                className="giirafe-brand-logo h-8 w-auto object-contain"
                loading="eager"
              />
            </div>
          </a>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className={`absolute top-1/2 right-4 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition duration-300 ${
              isMenuOpen ? "text-white" : "text-slate-950"
            }`}
          >
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-current transition duration-300 ${
                isMenuOpen ? "rotate-45" : "-translate-y-[6px]"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-current transition duration-300 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-current transition duration-300 ${
                isMenuOpen ? "-rotate-45" : "translate-y-[6px]"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 md:hidden transition duration-300 ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-[#050704]/96" />
        <div className="relative flex min-h-full flex-col px-8 pb-10 pt-28 text-white">
          <nav className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={onClose}
                className="text-[clamp(2.35rem,11vw,4.1rem)] leading-none font-light tracking-[-0.07em] text-white/92 transition duration-200 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-center">
            <a
              href={loginHref}
              onClick={onClose}
              className="login-orb flex h-[10.5rem] w-[10.5rem] items-center justify-center rounded-full text-[1.9rem] font-medium tracking-[-0.05em]"
            >
              Start
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function MobileFloatingLogin({ hidden }) {
  return (
    <a
      href={loginHref}
      className={`login-orb fixed right-4 z-40 flex h-[5.6rem] w-[5.6rem] items-center justify-center rounded-full text-base font-semibold tracking-[-0.03em] transition-all duration-300 md:hidden ${
        hidden ? "pointer-events-none translate-y-5 opacity-0" : "opacity-100"
      }`}
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      Start
    </a>
  );
}

function TopCenteredLogo() {
  return (
    <div className="mx-auto hidden justify-center pt-5 md:flex">
      <div className="giirafe-brand-link giirafe-brand-link--static">
        <img
          src="/Giirafe%20full.png"
          alt="Giirafe"
          className="giirafe-brand-logo"
          loading="eager"
        />
      </div>
    </div>
  );
}

function FoundersPage() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="founders-page mx-auto w-[min(1360px,calc(100vw-1.5rem))] px-4 pb-28 pt-22 md:px-6">
      <section className={`founders-hero ${introDone ? "founders-hero--done" : ""}`}>
        <h1 className="mx-auto max-w-5xl text-center text-5xl leading-[1.04] font-semibold tracking-[-0.075em] text-white md:text-8xl">
          Modern companies
          <br />
          are built with Giirafe
        </h1>
      </section>

      <section className={`founders-grid mt-10 grid gap-6 md:grid-cols-2 ${introDone ? "founders-grid--show" : ""}`}>
        <article className="founders-media-card founders-media-card--left">
          <img
            src="/giirafe-dashboard-preview.png"
            alt="Giirafe founder story visual"
            className="h-full w-full object-cover object-top"
          />
          <div className="founders-media-overlay">
            <p className="text-sm text-white/70">Co-Founder of Atelier Nord</p>
            <h2 className="text-2xl font-medium">Lea Martin</h2>
          </div>
        </article>

        <article className="founders-media-card founders-media-card--right">
          <div className="founders-lens">
            <div className="founders-lens__ring" />
            <div className="founders-lens__dot" />
          </div>
          <div className="founders-media-overlay">
            <p className="text-sm text-white/70">Co-Founder of Miroir Studio</p>
            <h2 className="text-2xl font-medium">Nassim Benali</h2>
          </div>
        </article>
      </section>
    </main>
  );
}

function TeamPage() {
  return (
    <main className="mx-auto w-[min(1280px,calc(100vw-1.5rem))] px-4 pb-28 pt-28 md:px-6">
      <section className="reveal">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Team</p>
        <h1 className="mt-3 text-5xl leading-[0.94] font-semibold tracking-[-0.08em] text-slate-950 md:text-7xl">
          Team
        </h1>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {busts.map((label, index) => (
          <article
            key={label}
            className="bust-card reveal rounded-[1.5rem] border border-white/20 bg-black p-5 text-white"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <div className="bust-card__art rounded-[1.2rem]">
              <div className="bust-card__halo" />
              <div className="bust-card__head" />
            </div>
            <p className="mt-4 text-sm text-white/72">Greek bust {index + 1}</p>
            <h2 className="text-xl font-medium">{label}</h2>
          </article>
        ))}
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-[min(940px,calc(100vw-1.5rem))] items-center px-4 pb-28 pt-28 md:px-6">
      <section className="glass-card reveal w-full rounded-[2rem] border border-white/80 bg-white/[0.86] p-7 md:p-10">
        <p className="eyebrow-pill">Contact</p>
        <h1 className="mt-5 text-4xl leading-[0.95] font-semibold tracking-[-0.07em] text-slate-950 md:text-5xl">
          Let’s talk about your restaurant operations
        </h1>
        <form className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="md:col-span-1">
            <label className="mb-1 block text-sm text-slate-600" htmlFor="contact-name">
              Full name
            </label>
            <input
              id="contact-name"
              type="text"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
              placeholder="Jane Doe"
            />
          </div>
          <div className="md:col-span-1">
            <label className="mb-1 block text-sm text-slate-600" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
              placeholder="you@restaurant.com"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm text-slate-600" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
              placeholder="Tell us about your setup, number of sites, and current tools."
            />
          </div>
          <div className="md:col-span-2">
            <button type="button" className="giirafe-solid-button px-6 py-3 text-sm font-semibold">
              Send message
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBottomLoginVisible, setIsBottomLoginVisible] = useState(false);
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCountry: defaultPhoneCountry.code,
    phone: "",
    businessType: "",
    role: "",
    location: "",
    message: "",
  });
  const [contactErrors, setContactErrors] = useState({});
  const repeatedMarquee = [...marqueeItems, ...marqueeItems, ...marqueeItems];
  const fieldBaseClass =
    "w-full min-h-[3.35rem] rounded-[1.15rem] border bg-white/90 px-4 py-3.5 text-[15px] leading-6 text-slate-800 outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.74),0_10px_30px_rgba(15,23,42,0.02)] transition placeholder:text-slate-400 focus:bg-white focus:shadow-[0_0_0_4px_rgba(148,163,184,0.12)] md:rounded-xl md:py-3";
  const fieldLabelClass =
    "mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 md:mb-1.5 md:text-xs md:tracking-[0.16em] md:text-slate-500";
  const selectedPhoneCountry =
    phoneCountries.find((country) => country.code === contactForm.phoneCountry) ?? defaultPhoneCountry;
  const mobileBottomLoginRef = useRef(null);
  const getFieldStateClass = (hasError) =>
    hasError
      ? "border-red-400 focus:border-red-400 focus:shadow-[0_0_0_4px_rgba(239,68,68,0.14)]"
      : "border-white/85 focus:border-slate-300";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const node = mobileBottomLoginRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsBottomLoginVisible(entry.isIntersecting),
      { threshold: 0.32 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleContactChange = (event) => {
    const { name, value } = event.target;
    setContactForm((previous) => ({ ...previous, [name]: value }));
    setContactErrors((previous) => ({
      ...previous,
      [name]: "",
      ...(name === "phoneCountry" ? { phone: "" } : {}),
    }));
  };

  const validateContactForm = () => {
    const nextErrors = {};

    if (!contactForm.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!contactForm.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!contactForm.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      nextErrors.email = "Please enter a valid email.";
    }

    const phoneDigits = contactForm.phone.replace(/\D/g, "");

    if (!contactForm.phone.trim()) {
      nextErrors.phone = "Phone is required.";
    } else if (phoneDigits.length < 8) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!contactForm.businessType) nextErrors.businessType = "Please select a business type.";
    if (!contactForm.role) nextErrors.role = "Please select your role.";
    if (!contactForm.location.trim()) nextErrors.location = "Location is required.";
    if (!contactForm.message.trim()) nextErrors.message = "Message is required.";

    setContactErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    if (!validateContactForm()) return;
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-950">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(240,227,206,0.24),transparent_34%),radial-gradient(circle_at_top_right,rgba(255,250,244,0.8),transparent_48%),radial-gradient(circle_at_center,rgba(255,250,244,0.62),transparent_58%),radial-gradient(circle_at_bottom,rgba(246,236,220,0.26),transparent_44%),linear-gradient(180deg,#fffefb_0%,#fdfaf5_46%,#faf4ec_100%)]" />
      <div className="grid-mask pointer-events-none fixed inset-0 -z-10 opacity-18" />
      <MobileHeader
        isMenuOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onToggle={() => setIsMobileMenuOpen((previous) => !previous)}
      />
      <TopCenteredLogo />

      <main
        id="top"
        className="mx-auto w-[min(1280px,calc(100vw-1.5rem))] scroll-mt-24 px-1 pb-24 pt-20 md:px-2 md:pb-28 md:pt-10"
      >
        <section className="px-4 pt-6 pb-10 md:px-6 md:pt-9 md:pb-12 xl:pt-11">
          <div className="reveal mx-auto max-w-6xl text-center">
            <h1 className="text-[3.85rem] leading-[0.94] font-semibold tracking-[-0.09em] md:text-[5rem] xl:text-[5.45rem]">
              <span className="block text-slate-950">One platform</span>
              <span className="block text-slate-950">to run restaurant operations</span>
              <span className="title-gradient block">like never before</span>
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
              Giirafe brings personnel, reservations, HACCP, stocks, finance and
              business visibility into one connected operating system.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <DemoButton className="px-6 py-3.5" />
            </div>
          </div>

          <div
            className="reveal relative mx-auto mt-10 max-w-6xl"
            style={{ animationDelay: "120ms" }}
          >
            <div className="float-slow absolute -inset-12 rounded-[52px] bg-[radial-gradient(circle,rgba(255,247,236,0.44),transparent_66%)] blur-3xl" />
            <HeroPreview />
          </div>
        </section>

        <section className="px-4 py-6 md:px-6 md:py-8">
          <div className="glass-card reveal overflow-hidden rounded-[1.8rem] border border-white/80 bg-white/[0.78] py-5 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur-xl">
            <div className="marquee-track flex min-w-max items-center gap-3 px-4">
              {repeatedMarquee.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className="glass-card flex shrink-0 items-center gap-3 rounded-full border border-white bg-white px-4 py-2.5 text-sm text-slate-600 shadow-[0_10px_28px_rgba(15,23,42,0.04)]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,#0b6f4d,#159567,#b8d38f)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="platform" className="scroll-mt-28 px-4 py-16 md:px-6 md:py-24">
          <SectionHeader
            eyebrow="Platform architecture"
            title="One operating layer across the whole restaurant."
            copy="Giirafe centralizes the workflows that usually live across fragmented restaurant software."
          />

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {coreCards.map((card, index) => (
              <article
                key={card.title}
                className="glass-card reveal rounded-[1.9rem] border border-white/75 bg-white/[0.76] p-5 md:p-6 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-slate-200 hover:bg-white/[0.88] hover:shadow-[0_28px_90px_rgba(15,23,42,0.08)]"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0d241b,#0b6f4d_48%,#4ab987)] text-sm font-semibold text-white shadow-[0_16px_36px_rgba(15,23,42,0.2)]">
                  0{index + 1}
                </div>
                <div className="mt-4 h-px w-16 bg-[linear-gradient(90deg,rgba(13,36,27,1),rgba(21,149,103,0.42),rgba(184,211,143,0))]" />
                <h3 className="heading-font mt-4 text-2xl tracking-[-0.05em] text-slate-950">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-7 text-slate-600">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="connected" className="scroll-mt-28 px-4 py-16 md:px-6 md:py-24">
          <div className="relative mt-6">
            <div className="pointer-events-none absolute left-1/2 top-0 hidden h-40 w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(11,111,77,0.28),rgba(74,185,135,0.2),transparent)] md:block" />

            <div className="glass-card connected-shell reveal relative mx-auto max-w-6xl rounded-[2.2rem] border border-white/80 bg-white/[0.84] p-6 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl md:p-8">
              <div className="connected-icon-shell absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <img
                  src="/giirafe_icon.png"
                  alt="Giirafe icon"
                  className="connected-icon-image"
                  loading="eager"
                />
              </div>

              <div className="pt-12 text-center md:pt-14">
                <span className="eyebrow-pill">Connected layer</span>
                <h2 className="title-gradient mt-5 text-4xl leading-[0.92] font-semibold tracking-[-0.07em] md:text-5xl">
                  Reservations, operations and business visibility finally work as one system.
                </h2>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {connectorCards.map((card) => (
                  <article
                    key={card.title}
                    className="glass-card rounded-[1.7rem] border border-white bg-white/80 px-5 py-5 text-left shadow-[0_16px_40px_rgba(15,23,42,0.04)]"
                  >
                    <h3 className="heading-font text-xl tracking-[-0.05em] text-slate-950">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-7 text-slate-600">
                      {card.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="stories" className="scroll-mt-28 px-4 py-16 md:px-6 md:py-24">
          <SectionHeader
            eyebrow="Product story"
            title="A clearer way to understand the platform."
            copy="Demand, execution, compliance, stock and financial visibility connect inside one product story."
          />

          <div className="mt-16 space-y-20 md:space-y-28">
            {stories.map((story, index) => {
              const reversed = index % 2 === 1;

              return (
                <div
                  key={story.title}
                  className={`reveal flex flex-col gap-8 md:items-center md:gap-14 ${
                    reversed ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <div className={`flex-1 ${reversed ? "md:text-right" : ""}`}>
                    <p className="story-kicker mb-4 text-sm font-medium uppercase tracking-[0.24em]">
                      {story.kicker}
                    </p>
                    <h3 className="heading-font text-4xl leading-[0.95] font-semibold tracking-[-0.06em] text-slate-950 md:text-5xl">
                      {story.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                      {story.description}
                    </p>
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <div className="w-full max-w-[560px]">
                      <StoryVisual type={story.visual} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-3 py-10 md:scroll-mt-28 md:px-6 md:py-14">
          <div className="glass-card reveal relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-[linear-gradient(155deg,rgba(255,255,255,0.82),rgba(255,255,255,0.62))] px-4 py-6 shadow-[0_25px_65px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-5 sm:py-7 md:rounded-[2rem] md:px-8 md:py-8">
            <div className="pointer-events-none absolute inset-x-6 top-0 h-24 bg-[radial-gradient(circle_at_top,rgba(255,248,238,0.88),transparent_72%)]" />
            <div className="relative z-10">
              <div className="mx-auto max-w-2xl text-center">
                <span className="eyebrow-pill">Contact</span>
                <h2 className="heading-font mx-auto mt-4 max-w-[13ch] text-[2.2rem] leading-[0.92] tracking-[-0.06em] text-slate-950 md:text-5xl">
                  Tell us more about your restaurant
                </h2>
                <p className="mx-auto mt-3 max-w-md text-[15px] leading-6 text-slate-600 md:text-base">
                  Share your business profile and we will get back to you with the best Giirafe setup for your team.
                </p>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="mx-auto mt-8 grid max-w-5xl gap-x-4 gap-y-5 md:mt-12 md:grid-cols-2 md:gap-y-4"
                noValidate
              >
                <div>
                  <label className={fieldLabelClass} htmlFor="home-first-name">
                    First name
                  </label>
                  <input
                    id="home-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={contactForm.firstName}
                    onChange={handleContactChange}
                    className={`${fieldBaseClass} ${getFieldStateClass(contactErrors.firstName)}`}
                    placeholder="Jean"
                  />
                  {contactErrors.firstName ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.firstName}</p>
                  ) : null}
                </div>
                <div>
                  <label className={fieldLabelClass} htmlFor="home-last-name">
                    Last name
                  </label>
                  <input
                    id="home-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={contactForm.lastName}
                    onChange={handleContactChange}
                    className={`${fieldBaseClass} ${getFieldStateClass(contactErrors.lastName)}`}
                    placeholder="Dupont"
                  />
                  {contactErrors.lastName ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.lastName}</p>
                  ) : null}
                </div>
                <div>
                  <label className={fieldLabelClass} htmlFor="home-email">
                    Email
                  </label>
                  <input
                    id="home-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    className={`${fieldBaseClass} ${getFieldStateClass(contactErrors.email)}`}
                    placeholder="you@restaurant.com"
                  />
                  {contactErrors.email ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.email}</p>
                  ) : null}
                </div>
                <div>
                  <label className={fieldLabelClass} htmlFor="home-phone">
                    Phone
                  </label>
                  <div
                    className={`flex flex-col overflow-hidden rounded-[1.15rem] border bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.74),0_10px_30px_rgba(15,23,42,0.02)] transition focus-within:bg-white sm:flex-row md:rounded-xl ${
                      contactErrors.phone
                        ? "border-red-400 focus-within:border-red-400 focus-within:shadow-[0_0_0_4px_rgba(239,68,68,0.14)]"
                        : "border-white/85 focus-within:border-slate-300 focus-within:shadow-[0_0_0_4px_rgba(148,163,184,0.12)]"
                    }`}
                  >
                    <div className="relative min-h-[3.35rem] border-b border-slate-200/80 bg-white/65 sm:min-w-[11rem] sm:border-r sm:border-b-0">
                      <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-base" aria-hidden="true">
                        {selectedPhoneCountry.flag}
                      </span>
                      <select
                        id="home-phone-country"
                        name="phoneCountry"
                        value={contactForm.phoneCountry}
                        onChange={handleContactChange}
                        aria-label="Phone country"
                        className="h-full w-full appearance-none bg-transparent py-3.5 pr-11 pl-10 text-[15px] font-medium text-slate-700 outline-none md:text-sm"
                      >
                        {phoneCountries.map((country) => (
                          <option key={country.code} value={country.code}>
                            {country.name}
                          </option>
                        ))}
                      </select>
                      <SelectChevron className="right-3" />
                    </div>
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-2.5 sm:py-0">
                      <span className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-slate-100 px-3 text-[13px] font-semibold tracking-[0.02em] text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.82)]">
                        {selectedPhoneCountry.dialCode}
                      </span>
                      <input
                        id="home-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        value={contactForm.phone}
                        onChange={handleContactChange}
                        className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] leading-6 text-slate-800 outline-none placeholder:text-slate-400 sm:py-3"
                        placeholder={selectedPhoneCountry.placeholder}
                      />
                    </div>
                  </div>
                  {contactErrors.phone ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.phone}</p>
                  ) : null}
                </div>
                <div>
                  <label className={fieldLabelClass} htmlFor="home-business-type">
                    Type of business
                  </label>
                  <div className="relative">
                    <select
                      id="home-business-type"
                      name="businessType"
                      value={contactForm.businessType}
                      onChange={handleContactChange}
                      className={`${fieldBaseClass} ${getFieldStateClass(contactErrors.businessType)} appearance-none pr-11 text-slate-700`}
                    >
                      <option value="" disabled>
                        Select type
                      </option>
                      <option>Traditional Restaurant</option>
                      <option>Quick Service Restaurant</option>
                      <option>Cafe / Coffee Shop</option>
                      <option>Bakery / Pastry Shop</option>
                      <option>Hotel Restaurant</option>
                      <option>Other</option>
                    </select>
                    <SelectChevron />
                  </div>
                  {contactErrors.businessType ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.businessType}</p>
                  ) : null}
                </div>
                <div>
                  <label className={fieldLabelClass} htmlFor="home-role">
                    Role
                  </label>
                  <div className="relative">
                    <select
                      id="home-role"
                      name="role"
                      value={contactForm.role}
                      onChange={handleContactChange}
                      className={`${fieldBaseClass} ${getFieldStateClass(contactErrors.role)} appearance-none pr-11 text-slate-700`}
                    >
                      <option value="" disabled>
                        Select role
                      </option>
                      <option>Owner</option>
                      <option>C-level</option>
                      <option>Manager</option>
                    </select>
                    <SelectChevron />
                  </div>
                  {contactErrors.role ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.role}</p>
                  ) : null}
                </div>
                <div className="md:col-span-2">
                  <label className={fieldLabelClass} htmlFor="home-location">
                    Location
                  </label>
                  <input
                    id="home-location"
                    name="location"
                    type="text"
                    list="france-cities"
                    autoComplete="address-level2"
                    value={contactForm.location}
                    onChange={handleContactChange}
                    className={`${fieldBaseClass} ${getFieldStateClass(contactErrors.location)}`}
                    placeholder="Paris, France"
                  />
                  {contactErrors.location ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.location}</p>
                  ) : null}
                  <datalist id="france-cities">
                    <option value="Paris" />
                    <option value="Marseille" />
                    <option value="Lyon" />
                    <option value="Toulouse" />
                    <option value="Nice" />
                    <option value="Nantes" />
                    <option value="Montpellier" />
                    <option value="Strasbourg" />
                    <option value="Bordeaux" />
                    <option value="Lille" />
                    <option value="Rennes" />
                    <option value="Reims" />
                    <option value="Le Havre" />
                    <option value="Saint-Etienne" />
                    <option value="Toulon" />
                    <option value="Grenoble" />
                    <option value="Dijon" />
                    <option value="Angers" />
                    <option value="Nimes" />
                    <option value="Villeurbanne" />
                    <option value="Clermont-Ferrand" />
                    <option value="Le Mans" />
                    <option value="Aix-en-Provence" />
                    <option value="Brest" />
                    <option value="Tours" />
                    <option value="Amiens" />
                    <option value="Limoges" />
                    <option value="Annecy" />
                    <option value="Perpignan" />
                    <option value="Metz" />
                    <option value="Besancon" />
                    <option value="Orleans" />
                    <option value="Mulhouse" />
                    <option value="Rouen" />
                    <option value="Caen" />
                    <option value="Nancy" />
                    <option value="Argenteuil" />
                    <option value="Montreuil" />
                    <option value="Avignon" />
                    <option value="Poitiers" />
                  </datalist>
                </div>
                <div className="md:col-span-2">
                  <label className={fieldLabelClass} htmlFor="home-message">
                    Message
                  </label>
                  <textarea
                    id="home-message"
                    name="message"
                    rows={6}
                    value={contactForm.message}
                    onChange={handleContactChange}
                    className={`${fieldBaseClass} min-h-[10.5rem] resize-y ${getFieldStateClass(contactErrors.message)}`}
                    placeholder="Tell us about your restaurant, your current setup, and your priorities."
                  />
                  {contactErrors.message ? (
                    <p className="mt-1 text-xs text-red-500">{contactErrors.message}</p>
                  ) : null}
                </div>
                <div className="md:col-span-2 pt-2">
                  <button type="submit" className="giirafe-solid-button w-full justify-center px-7 py-3.5 text-sm font-semibold sm:w-auto">
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div
            ref={mobileBottomLoginRef}
            className="reveal mt-10 flex flex-col items-center gap-4 md:hidden"
            style={{ animationDelay: "90ms" }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              Already using Giirafe?
            </p>
            <a
              href={loginHref}
              className="login-orb flex h-[13.75rem] w-[13.75rem] items-center justify-center rounded-full text-[2rem] font-medium tracking-[-0.05em]"
            >
              Start
            </a>
          </div>
        </section>
      </main>

      <MobileFloatingLogin hidden={isMobileMenuOpen || isBottomLoginVisible} />
      <FloatingNav />
    </div>
  );
}

export default App;
