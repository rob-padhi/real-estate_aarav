import { useRef, useState } from 'react'

const exterior = '/images/residences.png'
const garden = '/images/landscape-pavilion.png'
const living = 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85'
const interior = 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85'
const galleries = {
  'Project Views': [
    { title: 'The residential elevation', src: exterior, position: 'center', label: 'Artist’s impression' },
    { title: 'Landscape pavilion', src: garden, position: 'center', label: 'Artist’s impression' },
    { title: 'A greener outlook', src: exterior, position: 'right', label: 'Artist’s impression' },
  ],
  Amenities: [
    { title: 'A quiet corner to unwind', src: garden, position: 'right', label: 'Artist’s impression' },
    { title: 'Landscaped walking trails', src: garden, position: 'left', label: 'Artist’s impression' },
    { title: 'Open greens, everyday escapes', src: exterior, position: 'bottom', label: 'Artist’s impression' },
  ],
  Interiors: [
    { title: 'Room for life to unfold', src: living, position: 'center', label: 'Interior inspiration' },
    { title: 'Thoughtfully finished spaces', src: interior, position: 'center', label: 'Interior inspiration' },
    { title: 'Light-filled living', src: living, position: 'right', label: 'Interior inspiration' },
  ],
}
type Category = keyof typeof galleries
const categories = Object.keys(galleries) as Category[]

function GalleryImage({ src, title, position }: { src: string; title: string; position: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className="flex h-full items-center justify-center bg-[#e6e9df] px-6 text-center text-[#435747]">{title} · Image unavailable</div> : <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} style={{ objectPosition: position }} className="h-full w-full object-cover" />
}

export default function HomeGallery() {
  const [category, setCategory] = useState<Category>('Project Views')
  const [index, setIndex] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const changeCategory = (next: Category) => {
    setCategory(next)
    setIndex(0)
    track.current?.scrollTo({ left: 0, behavior: 'instant' })
  }
  const move = (direction: number) => {
    const next = Math.max(0, Math.min(galleries[category].length - 1, index + direction))
    const slide = track.current?.children[next] as HTMLElement | undefined
    if (slide && track.current) track.current.scrollTo({ left: slide.offsetLeft - (track.current.children[0] as HTMLElement).offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <section aria-labelledby="home-gallery-title" className="mx-auto max-w-[1320px] px-6 pb-16 pt-16 lg:px-12">
    <div className="flex flex-wrap items-center justify-between gap-6">
      <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#607452]">Explore the project</p><h2 id="home-gallery-title" className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-[40px]">A closer look at life here.</h2><p className="mt-4 text-base text-[#65715b]">Explore the architecture, landscaped spaces and interiors.</p></div>
      <a href="/aarav-sample-brochure.html" download="Aarav-Spaces-Sample-Brochure.html" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[#294b3c] px-6 text-sm font-semibold text-white hover:bg-[#183b2a]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 5C8 2 4 3 2 4v15c3-2 7-1 10 1 3-2 7-3 10-1V4c-2-1-6-2-10 1Zm0 0v15" /></svg>Download brochure</a>
    </div>
    <div role="tablist" aria-label="Gallery categories" className="mt-9 flex gap-4 border-b border-[#d9dfd0] sm:gap-8">
      {categories.map((name, i) => <button key={name} id={`home-gallery-tab-${i}`} role="tab" aria-selected={category === name} aria-controls="home-gallery-panel" tabIndex={category === name ? 0 : -1} onClick={() => changeCategory(name)} onKeyDown={e => {
        let next = i
        if (e.key === 'ArrowRight') next = (i + 1) % categories.length
        else if (e.key === 'ArrowLeft') next = (i + categories.length - 1) % categories.length
        else if (e.key === 'Home') next = 0
        else if (e.key === 'End') next = categories.length - 1
        else return
        e.preventDefault()
        changeCategory(categories[next])
        document.getElementById(`home-gallery-tab-${next}`)?.focus()
      }} className={`min-h-14 border-b-[3px] px-0.5 text-sm font-semibold sm:text-base ${category === name ? 'border-[#35523b] text-[#294b3c]' : 'border-transparent text-[#626d60] hover:text-[#294b3c]'}`}>{name}</button>)}
    </div>
    <div id="home-gallery-panel" role="tabpanel" aria-labelledby={`home-gallery-tab-${categories.indexOf(category)}`} className="relative mt-6">
      <div ref={track} onScroll={() => {
        if (!track.current) return
        const first = track.current.children[0] as HTMLElement
        const width = first.getBoundingClientRect().width + 20
        setIndex(Math.min(galleries[category].length - 1, Math.round(track.current.scrollLeft / width)))
      }} className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {galleries[category].map((image, i) => <figure key={`${category}-${i}`} className="w-[88%] shrink-0 snap-start last:mr-[12%] md:w-[46%] md:last:mr-[54%]">
          <div className="relative h-[290px] overflow-hidden sm:h-[360px] lg:h-[390px]"><GalleryImage key={`${category}-${i}`} {...image} /><span className="absolute bottom-3 left-3 rounded-sm bg-[#23372bec] px-2.5 py-1.5 text-xs text-white">{image.label}</span></div>
          <figcaption className="mt-3 text-base font-semibold">{image.title}</figcaption>
        </figure>)}
      </div>
      <button onClick={() => move(-1)} disabled={index === 0} aria-label="Previous gallery image" className="absolute left-3 top-[125px] flex h-12 w-12 items-center justify-center rounded-full bg-[#203c2f] text-2xl text-white shadow-lg hover:bg-[#345a43] disabled:cursor-default disabled:bg-[#52634f] sm:top-[160px] lg:top-[175px]">←</button>
      <button onClick={() => move(1)} disabled={index === galleries[category].length - 1} aria-label="Next gallery image" className="absolute right-3 top-[125px] flex h-12 w-12 items-center justify-center rounded-full bg-[#203c2f] text-2xl text-white shadow-lg hover:bg-[#345a43] disabled:cursor-default disabled:bg-[#52634f] sm:top-[160px] lg:top-[175px]">→</button>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#65715b]"><p>Illustrative views of The Grove Residences · Sample brochure downloads as HTML.</p><p aria-live="polite">{String(index + 1).padStart(2, '0')} <span className="mx-2">/</span> 03</p></div>
  </section>
}
