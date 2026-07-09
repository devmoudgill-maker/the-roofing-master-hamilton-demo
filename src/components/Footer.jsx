import { Phone, MapPin } from 'lucide-react'
import { BUSINESS, AREAS } from '../lib/content'
import { Wordmark } from './Wordmark'

const COLS = [
  {
    title: 'Roofing',
    links: ['Roof replacement', 'Leak repair', 'Flat roofing', 'Shingle install', 'Inspections', 'Eavestrough'],
  },
  {
    title: 'Service area',
    links: AREAS.slice(0, 6),
  },
  {
    title: 'Company',
    links: [
      ['About', '#about'],
      ['Why choose us', '#why'],
      ['Reviews', '#reviews'],
      ['Free quote', '#quote'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy pt-16 text-paper">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-b border-navy-line pb-14 lg:grid-cols-[1.5fr_repeat(3,0.9fr)]">
          <div className="col-span-2 lg:col-span-1">
            <Wordmark dark />
            <p className="mt-6 max-w-xs text-[0.92rem] leading-relaxed text-paper-mute">
              Hamilton's trusted roofing team. Honest estimates, certified crews, and a
              30-year warranty we put in writing.
            </p>
            <div className="mt-7 flex flex-col gap-3 text-sm">
              <a href={BUSINESS.tollFreeHref} className="flex items-center gap-3 text-paper/80 transition-colors hover:text-paper">
                <Phone size={15} className="text-orange-bright" />
                {BUSINESS.tollFree} <span className="text-paper-mute">· toll-free</span>
              </a>
              <a href={BUSINESS.localHref} className="flex items-center gap-3 text-paper/80 transition-colors hover:text-paper">
                <Phone size={15} className="text-orange-bright" />
                {BUSINESS.local} <span className="text-paper-mute">· local</span>
              </a>
              <span className="flex items-center gap-3 text-paper/80">
                <MapPin size={15} className="text-orange-bright" />
                {BUSINESS.address}
              </span>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="overline text-paper-mute">{col.title}</h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => {
                  const [label, href] = Array.isArray(l) ? l : [l, '#quote']
                  return (
                    <li key={label}>
                      <a href={href} className="text-[0.92rem] text-paper-mute transition-colors hover:text-paper">
                        {label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-7 text-sm text-paper-mute sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-verify" />
            Certified crews · Serving Hamilton &amp; the region
          </span>
        </div>
      </div>
    </footer>
  )
}
