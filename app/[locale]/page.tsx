import type { Metadata } from "next";
import Link from "next/link";
import {useTranslations} from 'next-intl';
import AnimatedCounter from "@/components/AnimatedCounter";
import LiveFleetDashboard from "@/components/LiveFleetDashboard";
import { BotIcon, CogIcon, UserIcon } from "@/components/Icons";
import OrgChart from "@/components/OrgChart";
import ScrollReveal from "@/components/ScrollReveal";

const CONSULT_URL = "https://calendar.notion.so/meet/tomaszwojewoda/aod";

export const metadata: Metadata = {
  title: "AI or Die — Deploy + Train + Advise",
  description:
    "AI or Die deploys your agents on pebble.bot and trains your team to use them.",
  openGraph: {
    title: "AI or Die — Deploy + Train + Advise",
    description:
      "We deploy AI direct reports on pebble.bot, train your team, then hand over control.",
    url: "https://aiordie.now",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI or Die — Scale Leaders With AI Teams",
    description:
      "AI or Die deploys agents on pebble.bot. Training is included, with optional advisory after handoff.",
  },
  alternates: { canonical: "https://aiordie.now" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AI or Die",
  url: "https://aiordie.now",
  description:
    "AI or Die deploys your agents on pebble.bot and trains your team to use them.",
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "Miami",
      addressRegion: "FL",
      addressCountry: "US",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Seattle",
      addressRegion: "WA",
      addressCountry: "US",
    },
  ],
};

const caseStudies = [
  {
    name: "TomBot",
    badge: "Zero-human operations",
    line: "A full company run by AI direct reports across leadership, execution, and reporting.",
    color: "#FF4C00",
    href: "https://www.realtom.bot/",
  },
  {
    name: "NEXORA",
    badge: "HKEX-listed · Global scale",
    line: "HKEX-listed Web3 infrastructure using AI direct reports to scale without proportional hiring.",
    color: "#3B82F6",
    href: "https://nexora.build",
  },
  {
    name: "Any.Markets",
    badge: "Startup launch stack",
    line: "AI advisors to CEO, CTO, and CMO deployed from day one for rapid market entry.",
    color: "#8B5CF6",
    href: "https://any.markets",
  },
  {
    name: "AI or Die",
    badge: "Dog-fooded daily",
    line: "Our own site, strategy, and output are operated by the same AI direct-report model.",
    color: "#10B981",
    href: "https://aiordie.now",
  },
];

const featuredRoles = [
  {
    name: "AI Chief of Staff",
    summary: "Coordinates cross-functional execution, daily priorities, and leadership-level blockers.",
  },
  {
    name: "AI Content Writer",
    summary: "Creates high-output blog, web, email, and social content in your exact brand voice.",
  },
  {
    name: "AI SDR",
    summary: "Prospects, personalizes outreach, qualifies leads, and fills your calendar with meetings.",
  },
  {
    name: "AI Financial Analyst",
    summary: "Builds forecasts, tracks burn, and turns numbers into board-ready decision support.",
  },
  {
    name: "AI Developer",
    summary: "Ships code, handles bug fixes, and accelerates product execution across your stack.",
  },
  {
    name: "AI Customer Support Agent",
    summary: "Handles tickets at scale, resolves common issues fast, and protects response-time SLAs.",
  },
];

export default function Home() {
  const t = useTranslations();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AI or Die",
    "url": "https://aiordie.now",
    "logo": "https://aiordie.now/brand/circle-mark-orange.svg",
    "description": "AI or Die deploys AI direct reports on pebble.bot, trains your team to run independently, and offers optional advisory support.",
    "address": [
      { "@type": "PostalAddress", "addressLocality": "Miami", "addressRegion": "FL", "addressCountry": "US" },
      { "@type": "PostalAddress", "addressLocality": "Seattle", "addressRegion": "WA", "addressCountry": "US" }
    ],
    "sameAs": ["https://aiordie.now"],
    "offers": {
      "@type": "Offer",
      "name": "AI Team Deployment",
      "price": "2500",
      "priceCurrency": "USD",
      "description": "One-time deployment model. Training included. Optional advisory."
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* Hero */}
      <section className="grain-overlay mesh-bg relative overflow-hidden border-b border-[var(--border)] px-6 pb-16 pt-12 sm:pt-20">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <ScrollReveal>
              <div className="glass-badge mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <span className="status-dot" /> AI CMO in production
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80}>
              <h1 className="font-space-grotesk text-balance text-5xl font-extrabold tracking-tight text-[var(--text-primary)] md:text-7xl">
                {t('hero.headline_1')}
                <br />
                <span className="text-[var(--accent)]">{t.rich('hero.headline_2', {
                  platform: (name) => <a href="https://pebble.bot" className="hover:underline">{name}</a>,
                })}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={140}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">{t('hero.subhead')}</p>
            </ScrollReveal>

            <ScrollReveal delayMs={220}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <div className="stat-pill rounded-full px-4 py-2 text-sm font-medium text-[var(--text-primary)]">
                  <AnimatedCounter to={22} /> Agents
                </div>
                <div className="stat-pill rounded-full px-4 py-2 text-sm font-medium text-[var(--text-primary)]">
                  <AnimatedCounter to={4} /> Business Units
                </div>
                <div className="stat-pill rounded-full px-4 py-2 text-sm font-medium text-[var(--text-primary)]">
                  24/7 Operations
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={260}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={CONSULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent rounded-lg px-7 py-3 text-base font-bold"
                >
                  {t('hero.cta_consult')}
                </a>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={160} direction="right">
            <aside className="float-soft rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-card)]/92 p-6 shadow-[0_30px_80px_-45px_rgba(255,76,0,0.7)] backdrop-blur">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Live load ticker
              </p>
              <div className="mb-4 flex items-end gap-2">
                <AnimatedCounter
                  to={22}
                  className="font-space-grotesk text-6xl font-extrabold leading-none text-[var(--text-primary)]"
                />
                <span className="pb-2 text-sm font-semibold text-[var(--text-secondary)]">
                  agents running right now
                </span>
              </div>
              <div className="space-y-2 font-mono text-xs">
                <p className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-secondary)]">
                  HQ/STATUS: <span className="text-emerald-500">HEALTHY</span>
                </p>
                <p className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-secondary)]">
                  AVG RESPONSE: <span className="text-[var(--text-primary)]">2.1s</span>
                </p>
                <p className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-secondary)]">
                  HUMAN HANDOFF: <span className="text-[var(--text-primary)]">Tomasz</span>
                </p>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      {/* Live Fleet */}
      <section className="bg-[var(--bg-secondary)] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Live Fleet · HQ (HEADQUARTERS)
            </p>
            <h2 className="font-space-grotesk mb-3 text-3xl font-bold tracking-tight md:text-5xl">
              This is not a mockup.
            </h2>
            <p className="mb-8 max-w-2xl text-[var(--text-secondary)]">
              Eight core agents shown below — including CPO and HRO. 20+ agents are live across five business units. This infrastructure runs every day before a single sales call.
            </p>
          </ScrollReveal>
          <LiveFleetDashboard />
        </div>
      </section>

      {/* Augmentation + Founder trap */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              The Augmentation Model
            </p>
            <h2 className="font-space-grotesk mb-4 text-3xl font-bold tracking-tight md:text-5xl">
              Keep your org chart. Multiply your team.
            </h2>
            <p className="mb-8 max-w-3xl text-[var(--text-secondary)]">
              Your leaders stay in charge. AI handles execution under them. Headcount stays lean while output compounds.
            </p>
          </ScrollReveal>

          <OrgChart />

          <ScrollReveal delayMs={120}>
            <p className="mt-10 max-w-3xl text-[var(--text-secondary)]">
              Our <Link href="/blog/the-math-ai-employees-vs-hiring" className="text-[var(--accent)] underline">cost comparison</Link> shows how to weigh staff costs against an illustrative $9,700 first-year agent budget. If your team spends $330,000 on this work today, start with the tasks you would actually hand off.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Agent platform</p>
            <h2 className="font-space-grotesk mb-4 text-3xl font-bold tracking-tight md:text-5xl">Where your agents run</h2>
            <p className="max-w-3xl text-[var(--text-secondary)]">
              We deploy your agents on <a href="https://pebble.bot" className="text-[var(--accent)] underline">pebble.bot</a>.
              AI or Die works with you to define each role, configure the agent for the job, and train the people who will work with it.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Case studies */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Client Proof
            </p>
            <h2 className="font-space-grotesk mb-4 text-3xl font-bold tracking-tight md:text-5xl">
              Built in public. Running in production.
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {caseStudies.map((item, idx) => (
              <ScrollReveal key={item.name} delayMs={idx * 70} className="h-full">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)]"
                >
                  <div className="mb-6 h-1.5 w-16 rounded-full" style={{ backgroundColor: item.color }} />
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="font-space-grotesk text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {item.name}
                    </h3>
                    <span className="rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)]">{item.line}</p>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Proof stats */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Dog Food Metrics
            </p>
            <h2 className="font-space-grotesk mb-8 text-3xl font-bold tracking-tight md:text-5xl">
              We run this system on ourselves first.
            </h2>
          </ScrollReveal>

          <div className="grid gap-4 md:grid-cols-2">
            <ScrollReveal>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-7">
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">Agents live</p>
                <AnimatedCounter to={22} className="font-space-grotesk text-5xl font-bold" />
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={70}>
              <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-subtle)] p-7">
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">Business units</p>
                <AnimatedCounter to={4} className="font-space-grotesk text-5xl font-bold" />
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-7">
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">First deployment</p>
                <span className="font-space-grotesk text-5xl font-bold">
                  1–<AnimatedCounter to={2} />wks
                </span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-7">
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">FTE load removed</p>
                <AnimatedCounter to={6} suffix="+" className="font-space-grotesk text-5xl font-bold text-[var(--text-primary)]" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="font-space-grotesk mb-7 text-3xl font-bold tracking-tight md:text-4xl">
              Human or AI. Always labeled.
            </h2>
          </ScrollReveal>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: UserIcon, title: "Human", text: "Consult call is with a real human, directly." },
              { icon: BotIcon, title: "AI", text: "Agent conversations are clearly marked AI." },
              { icon: CogIcon, title: "AI", text: "Operational outputs are labeled by source agent." },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <ScrollReveal key={item.title + i} delayMs={i * 70} className="h-full">
                  <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                    <Icon className="mb-3 h-6 w-6 text-[var(--accent)]" />
                    <p className="font-space-grotesk text-xl font-bold text-[var(--text-primary)]">{item.title}</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.text}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Multilingual */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Every Language. Every Currency.
            </p>
            <h2 className="font-space-grotesk mb-4 text-3xl font-bold tracking-tight md:text-5xl">
              Your AI direct reports speak every language your business does.
            </h2>
          </ScrollReveal>
          <ScrollReveal delayMs={80}>
            <p className="max-w-3xl text-[var(--text-secondary)]">
              AI or Die AI direct reports are multilingual by default. Documents, invoices, and research can be submitted in any language and any currency — the output comes back in whatever language you need. If your team works in Spanish but reports need to be in English, done. If a client sends contracts in German, your AI Legal Counsel reads them natively.
            </p>
          </ScrollReveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <ScrollReveal delayMs={100} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                <p className="font-space-grotesk text-xl font-bold text-[var(--text-primary)]">Input</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Submit documents, data, and instructions in any language. Invoices in any currency.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={170} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                <p className="font-space-grotesk text-xl font-bold text-[var(--text-primary)]">Process</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Agents understand context across languages — no translation layer, no loss of meaning.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={240} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                <p className="font-space-grotesk text-xl font-bold text-[var(--text-primary)]">Output</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Get results in whichever language you need. Same agent, any language, zero overhead.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Service model */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Deploy + Train + Advise
            </p>
            <h2 className="font-space-grotesk mb-2 text-3xl font-bold tracking-tight md:text-5xl">
              We build it. You own it. You run it.
            </h2>
            <p className="mb-10 text-[var(--text-secondary)]">AI support is free. Human support is premium.</p>
          </ScrollReveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "1. DEPLOY",
                text: "Assess, design, build, and deploy on pebble.bot. Then we hand over access.",
              },
              {
                title: "2. TRAIN",
                text: "Hands-on training and runbooks so your team runs independently from day one.",
              },
              {
                title: "3. ADVISE",
                text: "Optional advisory hours for edge cases your AI direct reports cannot solve alone.",
              },
            ].map((item) => (
              <div key={item.title} className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
                <h3 className="font-space-grotesk text-xl font-bold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
            <p className="text-sm text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">Support escalation:</span> Step 1 ask your AI team (free), Step 2 check your runbook (free), Step 3 call us (advisory).
            </p>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-space-grotesk text-3xl font-bold tracking-tight md:text-4xl">{t('roles.headline')}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {t('roles.subhead')}
              </p>
            </div>
            <Link
              href="/roles"
              className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-4 py-2 text-sm font-semibold text-[var(--accent)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
            >
              {t('roles.see_all')}
            </Link>
          </div>

          {/* Multi-role callout */}
          <div className="mb-8 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-subtle)] p-6 md:p-8">
            <div className="flex flex-wrap items-start gap-5">
              <div className="flex-1 min-w-[240px]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">The agent advantage</p>
                <h3 className="font-space-grotesk mt-2 text-xl font-bold text-[var(--text-primary)] md:text-2xl">
                  One agent. Multiple roles.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  With people, you hire a CFO or a lawyer. Never both. Skills don&apos;t stack like that.
                  With agents, they do. We regularly deploy single agents that cover finance <em>and</em> legal,
                  or marketing <em>and</em> sales — because there&apos;s no cognitive overhead, no context-switching cost,
                  no divided attention. One agent, configured across multiple disciplines, running everything simultaneously.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  We call these multi-role AI direct reports. When we scope your deployment, we&apos;ll tell you exactly
                  where combining roles saves you money without sacrificing output quality.
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-[var(--accent-border)] bg-[var(--bg)] p-5 min-w-[180px]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">Common combos</p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                  {[
                    "Finance + Legal",
                    "Marketing + Sales",
                    "Design + Engineering",
                    "Ops + Customer Success",
                    "Research + Content",
                  ].map((combo) => (
                    <li key={combo} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {combo}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredRoles.map((role, idx) => (
              <ScrollReveal key={role.name} delayMs={idx * 60} className="h-full">
                <article className="h-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[0_20px_40px_-30px_var(--accent)]">
                  <h3 className="font-space-grotesk text-lg font-bold text-[var(--text-primary)]">{role.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{role.summary}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing strip */}
      <section className="px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-5">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Deployment pricing starts at $2,500 one-time. Training included. Advisory optional.
          </p>
          <Link href="/pricing" className="text-sm font-semibold text-[var(--accent)] hover:underline">
            See deployment prices →
          </Link>
        </div>
      </section>

      {/* Math */}
      <section className="px-6 py-10 pb-20 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="font-space-grotesk mb-8 text-center text-3xl font-bold tracking-tight md:text-5xl">{t('math.headline')}</h2>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2">
            <ScrollReveal>
              <article className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-rose-700 dark:text-rose-300">{t('math.old_label')}</p>
                <div className="font-space-grotesk text-5xl font-bold text-[var(--text-primary)]">
                  $<AnimatedCounter to={350} suffix="K" />
                </div>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">Three human hires, overhead, downtime, and long recruiting cycles.</p>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={90}>
              <article className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-300">{t('math.new_label')}</p>
                <div className="font-space-grotesk text-5xl font-bold text-[var(--text-primary)]">
                  $<AnimatedCounter to={9.7} decimals={1} suffix="K" />
                </div>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">Illustrative first-year cost for three agents, including setup. See our cost comparison for the assumptions.</p>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mesh-bg border-t border-[var(--border)] px-6 py-20 text-center md:py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">AI or Die</p>
            <h2 className="font-space-grotesk text-balance text-4xl font-bold tracking-tight md:text-6xl">
              We deploy AI direct reports into your business. You own them. We&apos;re here if you need us.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              {t('cta.subhead')}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={CONSULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-block rounded-xl px-10 py-4 text-lg font-bold"
              >
                {t('cta.book')}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
