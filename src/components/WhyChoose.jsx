import { m } from 'framer-motion'
import { Award, ShieldCheck, ReceiptText, MapPin, Phone, Star } from 'lucide-react'
import { BUSINESS } from '../lib/content'
import { PHOTOS } from '../lib/images'
import Img from './Img'
import { Chip, Reveal, ButtonPrimary } from './ui'
import { viewport } from '../lib/motion'

const FEATURES = [
  {
    icon: Award,
    title: 'Certified experts',
    body: 'Fully trained, certified crews. The people who quote your roof are the people who stand behind it.',
  },
  {
    icon: ShieldCheck,
    title: '30-year guarantee',
    body: 'Premium materials and a workmanship warranty we put in writing — confidence that outlasts the weather.',
  },
  {
    icon: ReceiptText,
    title: 'Transparent pricing',
    body: 'Detailed, up-front estimates with no hidden line items. The number we write down is the one you plan around.',
  },
  {
    icon: MapPin,
    title: 'Local & reliable',
    body: 'A Hamilton-based team that answers fast — 60-minute emergency response, 24 hours a day.',
  },
]

export default function WhyChoose() {
  return (
    <section id="why" className="py-20 sm:py-28">
      <div className="shell grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* ── Feature image with integrated trust overlays ── */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[1.75rem] shadow-[var(--shadow-float)] ring-1 ring-line">
            <Img
              id={PHOTOS.homeDeck}
              alt="A Hamilton home protected by a The Roofing installation"
              sizes="(min-width: 1024px) 48vw, 100vw"
              widths={[480, 768, 1040]}
              className="aspect-[5/4] w-full object-cover lg:aspect-[4/5]"
            />
            {/* readability grade toward the bottom */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/92 via-navy/25 to-transparent" />
            {/* framing sheen */}
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/12" />

            {/* certified badge, top-left */}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-[0.78rem] font-semibold text-ink shadow-sm backdrop-blur-[10px]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-verify/15 text-verify">
                <ShieldCheck size={12} />
              </span>
              Certified crews
            </div>

            {/* glass stat bar, bottom */}
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white/12 px-4 py-3 ring-1 ring-white/20 backdrop-blur-[10px] sm:px-5">
              <div className="leading-tight">
                <div className="font-display text-3xl text-white">100%</div>
                <div className="text-[0.72rem] font-medium text-white/80">Satisfaction focus</div>
              </div>
              <div className="h-9 w-px bg-white/25" />
              <div className="leading-tight">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-gold text-gold" />
                  ))}
                  <span className="ml-1 text-sm font-bold text-white">5.0</span>
                </div>
                <div className="text-[0.72rem] font-medium text-white/80">
                  5,000+ homeowners
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Features ── */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <Chip>Why choose us</Chip>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-section mt-5 text-balance">
              Why homeowners pick <span className="accent">The</span> over the rest.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg leading-relaxed text-ink-soft">
              Dependable roofing isn't just about shingles. It's about who shows up, what they
              promise, and whether they keep it. Here's where we don't cut corners.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <m.div
                key={f.title}
                variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                transition={{ delay: i * 0.08 }}
                className="group rounded-2xl bg-white p-5 shadow-[var(--shadow-sm)] ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)] hover:ring-orange/25"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-soft text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                  <f.icon size={20} strokeWidth={2} />
                </span>
                <h3 className="mt-4 font-display text-xl tracking-tight text-ink">{f.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-soft">{f.body}</p>
              </m.div>
            ))}
          </div>

          <Reveal delay={0.1}>
            {/* Mobile: two compact, equal-width buttons side by side */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:hidden">
              <a
                href="#quote"
                className="sheen flex items-center justify-center gap-2 rounded-full bg-orange py-3.5 text-[0.95rem] font-semibold tracking-tight text-white shadow-[var(--shadow-orange)] transition-colors hover:bg-orange-deep"
              >
                Free quote
              </a>
              <a
                href={BUSINESS.tollFreeHref}
                className="flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[0.95rem] font-semibold tracking-tight text-ink ring-1 ring-line transition-colors hover:ring-ink/20"
              >
                <Phone size={16} className="text-orange" />
                Call us
              </a>
            </div>

            {/* Desktop: primary CTA alongside the visible phone number */}
            <div className="mt-8 hidden flex-wrap items-center gap-x-5 gap-y-4 sm:flex">
              <ButtonPrimary href="#quote">Get a free quote</ButtonPrimary>
              <a
                href={BUSINESS.tollFreeHref}
                className="inline-flex items-center gap-2.5 text-[0.95rem] font-semibold text-ink transition-colors hover:text-orange"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-soft text-orange">
                  <Phone size={16} />
                </span>
                {BUSINESS.tollFree}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
