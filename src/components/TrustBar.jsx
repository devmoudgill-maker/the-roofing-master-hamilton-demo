import { BadgeCheck } from 'lucide-react'
import { BADGES } from '../lib/content'

function BadgePill({ label }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.85rem] font-semibold tracking-tight text-ink shadow-[var(--shadow-sm)]">
      <BadgeCheck size={15} className="text-orange" strokeWidth={2.2} />
      {label}
    </span>
  )
}

export default function TrustBar() {
  return (
    <section className="py-6 sm:py-8" aria-label="Recognition and guarantees">
      <div className="shell">
        <p className="mb-6 text-center text-[0.72rem] font-bold uppercase tracking-[0.18em] text-ink-mute">
          Trusted &amp; recognised across the region
        </p>
      </div>

      {/* Full-bleed, edge-faded ticker gliding right → left. Two identical
          sets loop seamlessly; hovering pauses it. */}
      <div className="marquee-mask flex overflow-hidden">
        <div className="marquee-track flex shrink-0">
          <ul className="flex shrink-0 items-center gap-3 pr-3">
            {BADGES.map((b) => (
              <li key={b}>
                <BadgePill label={b} />
              </li>
            ))}
          </ul>
          <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden>
            {BADGES.map((b) => (
              <li key={`dup-${b}`}>
                <BadgePill label={b} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
