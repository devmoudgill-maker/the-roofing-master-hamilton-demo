import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ROOFING } from '../lib/content'
import { Chip, Reveal } from './ui'
import { viewport } from '../lib/motion'

export default function Services() {
  return (
    <section id="roofing" className="py-20 sm:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <Chip>What we do</Chip>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-section mt-5 text-balance">
              Full-service roofing, <span className="accent">one accountable crew.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">
              From a single slipped shingle to a full replacement — every service that keeps the
              weather where it belongs: outside.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROOFING.map((s, i) => (
            <m.a
              key={s.n}
              href="#quote"
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: (i % 3) * 0.08 }}
              className="group relative flex flex-col rounded-2xl bg-white p-6 shadow-[var(--shadow-sm)] ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)] hover:ring-orange/25"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm tabular-nums text-ink-mute">{s.n}</span>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-tint text-ink-mute transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{s.body}</p>
            </m.a>
          ))}
        </div>
      </div>
    </section>
  )
}
