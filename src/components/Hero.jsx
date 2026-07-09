import { m } from 'framer-motion'
import { Star, ShieldCheck, Clock, Phone } from 'lucide-react'
import { BUSINESS, PROOF } from '../lib/content'
import { PHOTOS, uns } from '../lib/images'
import { Chip, ButtonSoft } from './ui'
import Img from './Img'
import LeadForm from './LeadForm'
import { EASE } from '../lib/motion'

/* Local entrance rhythm — text/overlay only. The hero photo itself is the
   LCP and always renders at full opacity (never faded in). */
const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}
const stage = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}

function ReviewProof() {
  const avatars = [PHOTOS.worker, PHOTOS.homeDeck, PHOTOS.craftDetail]
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/12 px-3.5 py-2.5 ring-1 ring-white/15 backdrop-blur-[10px]">
      <div className="flex -space-x-2">
        {avatars.map((id, i) => (
          <img
            key={i}
            src={uns(id, 64)}
            alt=""
            width="32"
            height="32"
            loading="eager"
            decoding="async"
            className="h-8 w-8 rounded-full object-cover ring-2 ring-white/80"
          />
        ))}
      </div>
      <div className="leading-tight">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className="fill-gold text-gold" />
          ))}
          <span className="ml-1 text-sm font-bold text-white">5.0</span>
        </div>
        <div className="text-[0.72rem] font-medium text-white/80">
          {PROOF.clients} homeowners · Google &amp; HomeStars
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative pb-6 pt-24 sm:pt-28 lg:pb-10 lg:pt-32">
      {/* soft ambient blooms — slowly drifting for a living background.
         Clipped to their own layer so the card shadows below can breathe
         seamlessly into the next section (no hard cut-off). */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="glow-drift-a absolute -left-48 top-0 h-[42rem] w-[42rem]"
          style={{ background: 'radial-gradient(circle, var(--color-orange-glow), transparent 70%)' }}
        />
        <div
          className="glow-drift-b absolute -right-24 top-28 h-[36rem] w-[36rem]"
          style={{ background: 'radial-gradient(circle, rgba(201,210,245,0.45), transparent 70%)' }}
        />
      </div>

      <div className="shell relative grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-stretch">
        {/* ── Photo stage (rendered immediately — this is the LCP) ── */}
        <div className="relative flex min-h-[30rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 shadow-[var(--shadow-float)] ring-1 ring-white/10 sm:p-8 lg:min-h-[34rem]">
          <Img
            id={PHOTOS.heroRoofer}
            alt="A The Roofing crew member working on a residential roof"
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            widths={[480, 720, 1000, 1280]}
            fallbackW={1000}
            className="absolute inset-0 h-full w-full scale-105 object-cover"
          />
          {/* cinematic grade: deep navy base + warm light bloom from upper-right */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/20" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(120% 90% at 85% 8%, rgba(255,126,54,0.28), transparent 55%)',
            }}
          />
          {/* inner edge sheen for a framed, premium finish */}
          <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/12" />

          <m.div variants={stage} initial="hidden" animate="show" className="relative contents">
            <m.div variants={rise} className="relative flex items-start justify-between">
              <Chip tone="light">Hamilton &amp; the region</Chip>
              <div className="hidden items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-[0.78rem] font-semibold text-ink shadow-sm backdrop-blur sm:flex">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-verify/15 text-verify">
                  <ShieldCheck size={12} />
                </span>
                Licensed work · {PROOF.warranty}-yr warranty
              </div>
            </m.div>

            <div className="relative">
              <m.h1
                variants={rise}
                className="text-display max-w-[15ch] text-balance text-white"
                style={{ lineHeight: 1.08 }}
              >
                Roofing Hamilton can <span className="text-white">actually trust.</span>
              </m.h1>
              <m.p variants={rise} className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-white/90">
                Repairs, replacements &amp; full roof restoration — done by certified crews and backed by a
                {` ${PROOF.warranty}`}-year written warranty.
              </m.p>
              <m.div variants={rise} className="mt-6 flex flex-wrap items-center gap-3">
                <ButtonSoft href={BUSINESS.tollFreeHref} onNavy className="sheen">
                  <Phone size={16} className="text-orange-bright" />
                  {BUSINESS.tollFree}
                </ButtonSoft>
                <ReviewProof />
              </m.div>
            </div>
          </m.div>
        </div>

        {/* ── Lead form card ── */}
        <m.div
          id="quote-top"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.3 }}
          className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[var(--shadow-float)] ring-1 ring-line sm:p-7"
        >
          {/* accent hairline at the top edge of the form */}
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange via-orange-bright to-gold"
          />
          <div className="mb-5">
            <h2 className="font-display text-[1.75rem] leading-tight tracking-tight text-ink">
              Get your free roofing quote
            </h2>
            <p className="mt-1.5 flex items-center gap-2 text-sm text-ink-soft">
              <Clock size={15} className="text-orange" />
              Same-day estimates · No pressure, ever
            </p>
          </div>
          <LeadForm compact />
        </m.div>
      </div>
    </section>
  )
}
