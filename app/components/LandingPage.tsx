"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  Clapperboard,
  Menu,
  Moon,
  Search,
  Send,
  Share2,
  Sparkles,
  Sun,
  Target,
  Wand2,
  X,
  type LucideIcon
} from "lucide-react";
import {
  languageNames,
  type Locale,
  type PageContent,
  type ServiceIconKey
} from "../[locale]/content";

type LandingPageProps = {
  copy: PageContent;
  locale: Locale;
};

type Theme = "light" | "dark";

const serviceIcons: Record<ServiceIconKey, LucideIcon> = {
  search: Search,
  target: Target,
  social: Share2,
  video: Clapperboard,
  analytics: BarChart3,
  brand: Wand2
};

function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem("theme") as Theme | null;
    const preferred = window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
    const nextTheme = stored ?? preferred;
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const nextTheme = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      window.localStorage.setItem("theme", nextTheme);
      return nextTheme;
    });
  };

  return { theme, toggleTheme };
}

function ServiceIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="service-icon" aria-hidden="true">
      <Icon size={24} strokeWidth={1.8} />
    </span>
  );
}

export default function LandingPage({ copy, locale }: LandingPageProps) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const alternateLocale = locale === "en" ? "et" : "en";
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  const MenuIcon = menuOpen ? X : Menu;

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px 8% 0px", threshold: 0.04 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [locale]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <Link
          className="brand-mark"
          href={`/${locale}`}
          aria-label="Creative Performance Agency"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-symbol" aria-hidden="true">
            CPA
          </span>
          <span>Creative Performance</span>
        </Link>

        <nav
          className={menuOpen ? "nav-links is-open" : "nav-links"}
          aria-label="Primary navigation"
        >
          <a href="#services" onClick={() => setMenuOpen(false)}>
            {copy.nav.services}
          </a>
          <a href="#method" onClick={() => setMenuOpen(false)}>
            {copy.nav.method}
          </a>
          <a href="#analytics" onClick={() => setMenuOpen(false)}>
            {copy.nav.analytics}
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            {copy.nav.contact}
          </a>
        </nav>

        <div className="toolbar" aria-label="Language and theme controls">
          <Link
            className="language-switch"
            href={`/${alternateLocale}`}
            hrefLang={alternateLocale}
            aria-label={`Switch to ${languageNames[alternateLocale]}`}
          >
            {alternateLocale.toUpperCase()}
          </Link>
          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? copy.theme.light : copy.theme.dark}
          >
            <ThemeIcon size={18} />
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Open navigation"
            aria-expanded={menuOpen}
          >
            <MenuIcon size={19} />
          </button>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="section-inner hero-grid">
          <div className="hero-copy pop-in">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="hero-title">
              <span>{copy.hero.title.split(" ")[0]}</span>{" "}
              {copy.hero.title.split(" ").slice(1).join(" ")}
            </h1>
            <p className="hero-lead">{copy.hero.lead}</p>
            <p className="hero-body">{copy.hero.body}</p>
            <p className="hero-punch">{copy.hero.punch}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button button-secondary" href="#services">
                <span>{copy.hero.secondaryCta}</span>
                <ChevronRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-visual pop-in delay-1" aria-hidden="true">
            <div className="gradient-plate" />
            <div className="hero-media">
              <Image
                src="/assets/creative-agency-hero.png"
                alt=""
                fill
                priority
                sizes="(max-width: 960px) 86vw, 520px"
              />
            </div>

            <div className="floating-card metric-card top-card">
              <strong>SEO +280%</strong>
              <span>Organic growth</span>
            </div>
            <div className="floating-card metric-card bottom-card">
              <strong>AI Ads</strong>
              <span>Video campaigns</span>
            </div>
            <div className="floating-card pulse-card">
              <Sparkles size={18} />
              <span>Creative tests live</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="Agency performance signals">
        <div className="section-inner stats-grid">
          {copy.stats.map((stat, index) => (
            <div className="stat reveal" style={{ transitionDelay: `${index * 70}ms` }} key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="services">
        <div className="section-inner">
          <div className="section-heading center reveal">
            <p className="eyebrow">{copy.nav.services}</p>
            <h2>{copy.servicesTitle}</h2>
            <p>{copy.servicesIntro}</p>
          </div>

          <div className="service-grid">
            {copy.services.map((service, index) => (
              <article
                className="service-card reveal"
                style={{ transitionDelay: `${index * 55}ms` }}
                key={service.title}
              >
                <ServiceIcon icon={serviceIcons[service.icon]} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="service-tags" aria-label={`${service.title} focus areas`}>
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-contrast" id="method">
        <div className="section-inner method-layout">
          <div className="section-heading compact reveal">
            <p className="eyebrow">{copy.nav.method}</p>
            <h2>{copy.methodTitle}</h2>
          </div>
          <div className="method-steps">
            {copy.method.map((step, index) => (
              <article
                className="method-step reveal"
                style={{ transitionDelay: `${index * 80}ms` }}
                key={step.title}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="analytics">
        <div className="section-inner console-layout">
          <div className="growth-panel reveal">
            <p className="eyebrow">{copy.nav.analytics}</p>
            <h2>{copy.console.title}</h2>
            <p>{copy.console.text}</p>

            <div className="loading-stack" aria-label={copy.console.result}>
              <div className="loading-row">
                <span>{copy.console.traffic}</span>
                <strong>88%</strong>
                <div className="loading-track">
                  <span className="loading-fill fill-traffic" />
                </div>
              </div>
              <div className="loading-row">
                <span>{copy.console.creative}</span>
                <strong>76%</strong>
                <div className="loading-track">
                  <span className="loading-fill fill-creative" />
                </div>
              </div>
              <div className="loading-row">
                <span>{copy.console.tracking}</span>
                <strong>93%</strong>
                <div className="loading-track">
                  <span className="loading-fill fill-tracking" />
                </div>
              </div>
            </div>
          </div>

          <div className="proof-panel reveal delay-1">
            <div className="video-chip">
              <Sparkles size={16} aria-hidden="true" />
              <span>AI video / PPC / SEO / CRO</span>
            </div>
            <h2>{copy.proof.title}</h2>
            <ul>
              {copy.proof.points.map((point) => (
                <li key={point}>
                  <Check size={18} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-inner contact-box reveal">
          <div className="contact-copy">
            <p className="eyebrow">{copy.nav.contact}</p>
            <h2>{copy.contact.heading}</h2>
            <p>{copy.contact.text}</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>{copy.contact.name}</span>
              <input name="name" type="text" placeholder={copy.contact.name} required />
            </label>
            <label>
              <span>{copy.contact.email}</span>
              <input name="email" type="email" placeholder={copy.contact.email} required />
            </label>
            <label>
              <span>{copy.contact.company}</span>
              <input name="company" type="text" placeholder={copy.contact.company} />
            </label>
            <label>
              <span>{copy.contact.message}</span>
              <textarea name="message" placeholder={copy.contact.message} rows={5} />
            </label>
            <button className="button button-primary" type="submit">
              <span>{copy.contact.submit}</span>
              <Send size={17} aria-hidden="true" />
            </button>
            {submitted ? <p className="form-status">{copy.contact.success}</p> : null}
          </form>
        </div>
      </section>
    </main>
  );
}
