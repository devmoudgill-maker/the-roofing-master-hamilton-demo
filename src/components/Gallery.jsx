import { GALLERY_TOP, GALLERY_BOTTOM } from '../lib/images'
import Img from './Img'
import { Chip, Reveal } from './ui'

function GalleryCard({ id, alt = '' }) {
  return (
    <li className="shrink-0">
      <div className="group h-44 w-64 overflow-hidden rounded-2xl ring-1 ring-line sm:h-56 sm:w-80">
        <Img
          id={id}
          alt={alt}
          sizes="(min-width: 640px) 320px, 256px"
          widths={[256, 320, 480, 640]}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>
    </li>
  )
}

/* One edge-faded row. Two identical sets loop seamlessly; `reverse`
   flips the travel direction. Hovering pauses it. */
function Row({ images, reverse = false }) {
  return (
    <div className="gallery-mask flex overflow-hidden">
      <div className={`gallery-track ${reverse ? 'reverse' : ''}`}>
        <ul className="flex items-center gap-4 pr-4 sm:gap-5 sm:pr-5">
          {images.map((id, i) => (
            <GalleryCard key={i} id={id} alt="A recent The Roofing project" />
          ))}
        </ul>
        <ul className="flex items-center gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden>
          {images.map((id, i) => (
            <GalleryCard key={`dup-${i}`} id={id} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Gallery() {
  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <Chip>Our work</Chip>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-section mt-5 text-balance">
              Work you'll want to <span className="accent">show off.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">
              A look at recent Hamilton roofs — replacements, restorations and clean finishes
              done to the The standard.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Top row glides left → right, bottom row right → left. */}
      <div className="mt-12 flex flex-col gap-4 sm:mt-14 sm:gap-5">
        <Row images={GALLERY_TOP} reverse />
        <Row images={GALLERY_BOTTOM} />
      </div>
    </section>
  )
}
