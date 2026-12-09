import { useEffect, useState } from 'react'
import CmsAdminLink from './CmsAdminLink'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { pagePaths, projectSlugs, type Page } from './navigation'
import Testimonials from './Testimonials'
import HomeGallery from './HomeGallery'
import LocationSection from './LocationSection'
import UnitPlans from './UnitPlans'
import ProjectDimensions from './ProjectDimensions'
import ConstructionTimeline from './ConstructionTimeline'

const hero = '/images/residences.png'
const projects = [
  { name: 'The Grove Residences', area: 'Whitefield, Bengaluru', type: 'Ongoing', beds: '2 & 3 BHK', size: '1,250 – 1,850', price: '₹ 95 Lakhs', image: hero, tag: 'New launch', position: 'center' },
  { name: 'Aaranya Parkside', area: 'Sarjapur Road, Bengaluru', type: 'Ongoing', beds: '3 & 4 BHK', size: '1,750 – 2,600', price: '₹ 1.45 Cr', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85', tag: 'Under construction', position: 'center' },
  { name: 'The Palm Court', area: 'Jakkur, Bengaluru', type: 'Completed', beds: '2 & 3 BHK', size: '1,180 – 1,750', price: '₹ 82 Lakhs', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85', tag: 'Ready to move', position: 'center' },
]
function Icon({ name, className = '' }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M4 12h16M14 6l6 6-6 6" /></>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
    bed: <><path d="M3 18V7m18 11v-7H3m0 5h18M6 11V7h12v4M3 18v2m18-2v2" /></>,
    size: <><path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6M3 3l6 6m12-6-6 6M3 21l6-6m12 6-6-6" /></>,
    leaf: <><path d="M20 3C9 2 3 7 5 14s16 7 15-11Z"/><path d="m4 21 11-12" /></>,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
    building: <><path d="M5 21V4h11v17M3 21h18M16 10h4v11M8 8h5M8 12h5M8 16h5" /></>,
    phone: <path d="m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c-1 6-6 5-11 1S1 8 7 3Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
  }
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.arrow}</svg>
}
function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`${className} flex items-center justify-center bg-[#e6e9df] text-[#435747]`}><Icon name="building" /><span className="ml-2">{alt}</span></div> : <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />
}
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#294b3c] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#183b2a]'
const eyebrow = 'text-xs font-bold uppercase tracking-[0.2em] text-[#607452]'
const projectSections = ['About project', 'Gallery', 'Construction timeline', 'Dimensions', 'Floor plan', '2D view', '3D view']
const projectSectionId = (name: string) => `project-${name.toLowerCase().replaceAll(' ', '-')}`
export default function App({ page = 'home', projectIndex = 0 }: { page?: Page; projectIndex?: number }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const enquiryIndex = projectSlugs.indexOf(searchParams.get('project') || '')
  const selected = page === 'contact' && enquiryIndex >= 0 ? enquiryIndex : projectIndex
  const [filter, setFilter] = useState('All projects')
  const [bedroom, setBedroom] = useState('2 BHK')
  const [menu, setMenu] = useState(false)
  const [sent, setSent] = useState(false)
  const [heroScene, setHeroScene] = useState(0)
  const [heroZoom, setHeroZoom] = useState(false)
  const project = projects[selected]
  useEffect(() => {
    setMenu(false)
    setSent(false)
    document.title = `${page === 'project' ? project.name : ({ home: 'Homes for a life well lived', about: 'About us', projects: 'Our projects', contact: 'Contact us', notFound: 'Page not found' } as const)[page]} | Aarav Spaces`
    const frame = requestAnimationFrame(() => {
      if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location.pathname, location.hash, page, project.name])
  const go = (next: Page) => {
    setMenu(false)
    navigate(next === 'contact' && page === 'project' ? `${pagePaths.contact}?project=${projectSlugs[selected]}` : pagePaths[next])
  }
  const openProject = (i: number) => { setMenu(false); navigate(`/projects/${projectSlugs[i]}`) }
  const explore = () => { setMenu(false); navigate(pagePaths.projects) }
  return <div>
    <div className="bg-[#294737] px-5 py-2.5 text-center text-xs tracking-wide text-white">Thoughtfully built. Beautifully lived. <span className="ml-2 text-[#dce6cc]">Discover a place to call your own.</span></div>
    <header className="relative z-20 border-b border-[#e9e8e0] bg-[#fcfbf8]">
      <div className="mx-auto flex h-23 max-w-[1320px] items-center justify-between gap-6 px-6 lg:px-12">
        <button onClick={() => go('home')} className="flex min-h-12 items-center gap-2.5 text-left" aria-label="Aarav Spaces home">
          <svg width="37" height="42" viewBox="0 0 37 42" fill="none" aria-hidden="true"><path d="M2 33 18 3l17 30H25L18 19l-7 14H2Z" stroke="#35523b" strokeWidth="1.8"/><path d="M11 33h14M8 39h21" stroke="#a08961" strokeWidth="1.7"/></svg>
          <span><span className="block font-display text-[24px] font-bold leading-none tracking-[0.12em]">AARAV</span><span className="mt-1.5 block text-[10px] font-semibold tracking-[0.38em]">SPACES FOR LIFE</span></span>
        </button>
        <nav className={`${menu ? 'absolute left-0 right-0 top-full flex flex-col border-b bg-[#fcfbf8] p-6' : 'hidden'} items-center gap-7 text-sm md:static md:flex md:flex-row md:border-0 md:p-0 lg:gap-10`} aria-label="Main navigation">
          {(['home', 'about'] as const).map(p => <Link key={p} to={pagePaths[p]} aria-current={page === p ? 'page' : undefined} className={`inline-flex min-h-11 items-center border-b-2 ${page === p ? 'border-[#53734a] font-semibold' : 'border-transparent text-[#5a625b]'}`}>{p === 'home' ? 'Home' : 'About us'}</Link>)}
          <Link to={pagePaths.projects} aria-current={page === 'projects' || page === 'project' ? 'page' : undefined} className={`flex min-h-11 items-center gap-2 ${page === 'projects' || page === 'project' ? 'font-semibold' : 'text-[#5a625b]'}`}>Our projects</Link>
          <Link to={pagePaths.contact} aria-current={page === 'contact' ? 'page' : undefined} className={`inline-flex min-h-11 items-center ${page === 'contact' ? 'font-bold' : 'text-[#5a625b]'}`}>Contact us</Link>
        </nav>
        <button onClick={() => go('contact')} className={`${primary} hidden md:inline-flex`}>Book a site visit <Icon name="arrow" className="w-4" /></button>
        <button className="min-h-11 min-w-11 text-2xl md:hidden" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>{menu ? '×' : '☰'}</button>
      </div>
    </header>
    <main>
      {page === 'home' && <>
        <section aria-label="Discover The Grove Residences" className="mx-auto grid max-w-[1440px] lg:min-h-[610px] lg:grid-cols-[39%_61%]">
          <div className="flex flex-col items-start justify-center px-6 py-12 sm:px-10 lg:py-16 lg:pl-12 lg:pr-8 xl:pl-20">
            <p className={eyebrow}>Bengaluru. A little more belonging.</p>
            <h1 className="mt-6 font-display text-[48px] font-bold leading-[1.12] tracking-[-2px] sm:text-[58px] xl:text-[64px]">More life.<br />More space.<br /><span className="text-[#65794f]">More home.</span></h1>
            <p className="mt-6 max-w-xs text-base leading-7 text-[#626d60]">Thoughtful homes. Greener days.<br />A place that feels like you.</p>
            <div className="mt-8">
              <p className="text-sm text-[#52654a]">{projects[0].beds} · From <strong className="ml-1 font-display text-2xl font-semibold text-[#294b3c]">{projects[0].price}*</strong></p>
            </div>
            <button onClick={explore} className={`${primary} mt-7`}>Find your home <Icon name="arrow" className="w-4" /></button>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#65715b]">*Indicative pricing. Taxes & registration extra.</p>
          </div>
          <div className="relative isolate min-h-[440px] overflow-hidden bg-[#dce3d3] sm:min-h-[520px] lg:min-h-[610px]">
            <div className={`absolute inset-0 transition-transform duration-[1200ms] ease-out motion-reduce:transition-none ${heroZoom ? 'scale-[1.2]' : 'scale-100'}`}>
              <Photo key={heroScene} src={heroScene === 0 ? hero : '/images/landscape-pavilion.png'} alt={heroScene === 0 ? 'Explore the contemporary residences and landscaped grounds at The Grove' : 'Explore the garden pavilion and lush walking trails at The Grove'} className="h-full w-full object-cover object-center" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12261c] via-transparent to-transparent" />
            <div className="absolute left-5 right-5 top-5 flex flex-wrap items-center justify-between gap-3 sm:left-7 sm:right-7">
              <div className="flex rounded-full border border-white/60 bg-[#fcfbf8f5] p-1 shadow-sm" role="group" aria-label="Explore project views">
                {['Residences', 'Gardens'].map((name, i) => <button key={name} onClick={() => { setHeroScene(i); setHeroZoom(false) }} aria-pressed={heroScene === i} className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${heroScene === i ? 'bg-[#294b3c] text-white' : 'text-[#40553b] hover:bg-[#e9eddf]'}`}>{name}</button>)}
              </div>
              <button onClick={() => setHeroZoom(!heroZoom)} aria-pressed={heroZoom} aria-label={heroZoom ? 'Zoom out of project image' : 'Zoom in on project image'} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-[#fcfbf8f5] text-[#294b3c] shadow-sm hover:bg-white"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6M7 10h6" />{!heroZoom && <path d="M10 7v6" />}</svg></button>
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8 sm:right-8">
              <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[.15em] text-[#e2eadb]"><span className="h-px w-7 bg-[#d4dfc6]" /><span aria-live="polite">{heroScene === 0 ? '01 / The architecture' : '02 / The outdoors'}</span></div>
              <div className="flex items-end justify-between gap-4">
                <div><h2 className="font-display text-2xl font-medium sm:text-3xl">{projects[0].name}</h2><p className="mt-2 flex items-center gap-1.5 text-sm text-[#e2eadb]"><Icon name="pin" className="h-4 w-4" />{projects[0].area}</p></div>
                <button onClick={() => openProject(0)} aria-label="Explore The Grove Residences project details" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d9e3d0] bg-[#fcfbf8] text-[#294b3c] transition-colors hover:bg-[#dce5cf]"><Icon name="arrow" /></button>
              </div>
              <p className="mt-5 text-xs text-[#e2eadb]">Artist’s impression · Choose a view above to explore</p>
            </div>
          </div>
        </section>
        <section className="border-y border-[#e6e8de] bg-[#f3f4ed]">
          <div className="mx-auto grid max-w-[1224px] grid-cols-2 gap-y-7 px-6 py-8 md:grid-cols-4 lg:px-0">
            {[['15+', 'Years of building trust'], ['1,200+', 'Happy families'], ['12', 'Landmark projects'], ['1.8M+', 'Sq. ft. thoughtfully crafted']].map(([n, t], i) => <div key={t} className={`text-center md:pl-10 md:text-left ${i ? 'md:border-l md:border-[#dce0d3]' : ''}`}><div className="font-display text-[30px] font-semibold tracking-tight">{n}<span className="ml-2 text-lg text-[#82916e]">.</span></div><p className="mt-1 text-xs text-[#626c5b]">{t}</p></div>)}
          </div>
        </section>
      </>}
      {(page === 'home' || page === 'projects') && <>
        {page === 'projects' && <div className="mx-auto max-w-[1320px] px-6 pt-12 lg:px-12"><p className={eyebrow}>Thoughtfully designed. Beautifully connected.</p><h1 className="mt-4 font-display text-5xl tracking-tight">Our projects</h1><p className="mt-4 text-base text-[#626d60]">Explore ongoing communities and completed homes across Bengaluru.</p></div>}
        <section id="projects" className="mx-auto max-w-[1320px] scroll-mt-6 px-6 py-16 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6"><div><p className={eyebrow}>Spaces for every chapter</p><h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-[36px]">Find your kind of home.</h2><p className="mt-3 text-sm text-[#707368]">Designed around life. Built around you.</p></div>
            <div className="flex rounded-md border border-[#e4e5dc] bg-[#f5f5ef] p-1" aria-label="Filter projects">{['All projects', 'Ongoing', 'Completed'].map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`min-h-10 rounded px-4 text-xs font-medium sm:px-5 ${filter === f ? 'bg-[#2d4a38] text-white shadow-sm' : 'text-[#626b5c] hover:bg-[#e6e9df]'}`}>{f}</button>)}</div>
          </div>
          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {projects.map((p, i) => (filter === 'All projects' || p.type === filter) && <article key={p.name} className="group overflow-hidden rounded-lg border border-[#e1e4da] bg-white">
              <button onClick={() => openProject(i)} className="relative block h-[235px] w-full overflow-hidden text-left" aria-label={`Explore ${p.name}`}><Photo src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded bg-[#fffffff0] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider"><span className={`mr-1.5 ${p.type === 'Completed' ? 'text-[#587441]' : 'text-[#a17c37]'}`}>●</span>{p.tag}</span><span className="absolute bottom-3 right-3 rounded bg-[#26382bd9] px-2 py-1 text-[10px] text-white">Artist’s impression</span></button>
              <div className="p-5"><h3 className="font-display text-xl font-semibold tracking-tight">{p.name}</h3><p className="mt-2 flex items-center gap-1.5 text-xs text-[#73796d]"><Icon name="pin" className="h-3.5 w-3.5" />{p.area}</p><div className="my-5 flex gap-5 border-b border-[#e8ebe2] pb-5 text-xs text-[#5e6959]"><span className="flex items-center gap-2"><Icon name="bed" className="h-4 w-4" />{p.beds}</span><span className="flex items-center gap-2"><Icon name="size" className="h-3.5 w-3.5" />{p.size} sq. ft.</span></div><div className="flex items-center justify-between"><div><p className="text-[10px] text-[#73796d]">Starting from</p><p className="mt-0.5 text-lg font-semibold">{p.price}<span className="ml-1 text-xs font-normal">*</span></p></div><button onClick={() => openProject(i)} className="flex min-h-11 items-center gap-2 text-xs font-semibold">View project <Icon name="arrow" className="w-4" /></button></div></div>
            </article>)}
          </div>
          <p className="mt-4 text-xs text-[#73796d]">*Indicative pricing. Taxes and registration extra. Illustrative project information.</p>
        </section>
      </>}
      {page === 'home' && <>
        <section className="bg-[#eeefe6] py-16">
          <div className="mx-auto grid max-w-[1224px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-0">
            <figure className="relative overflow-hidden rounded-lg">
              <Photo src="/images/landscape-pavilion.png" alt="A timber garden pavilion surrounded by lush planting and thoughtfully designed apartment homes" className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[560px]" />
              <figcaption className="absolute bottom-5 left-5 right-5 rounded-md border border-white/60 bg-[#fcfbf8f5] px-5 py-4">
                <p className="flex items-center gap-2 text-sm font-semibold"><Icon name="leaf" className="h-4 w-4" /> A little closer to nature.</p>
                <p className="mt-1.5 text-sm text-[#626d60]">Thoughtfully landscaped. Beautifully connected.</p>
              </figcaption>
              <span className="absolute left-4 top-4 rounded bg-[#26382bed] px-2.5 py-1.5 text-xs text-white">Artist’s impression</span>
            </figure>
            <div>
              <p className={eyebrow}>The Aarav difference</p>
              <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight">Good homes begin<br />with good intentions.</h2>
              <div className="mt-8 space-y-6">
                {[['leaf', 'Room to breathe', 'Open greens and thoughtful spaces that bring nature home.'], ['building', 'Made for real life', 'Intuitive layouts, quality materials, and details that make a difference.'], ['shield', 'Trust, built in', 'Transparent processes and a commitment that goes beyond handover.']].map(([icon, title, text]) => <div key={title} className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#cfd5c3] bg-[#f5f6ee]"><Icon name={icon} className="h-6 w-6" /></span><div><h3 className="text-base font-semibold">{title}</h3><p className="mt-1.5 max-w-sm text-sm leading-6 text-[#626d60]">{text}</p></div></div>)}
              </div>
              <button onClick={() => go('about')} className="mt-8 flex min-h-11 items-center gap-3 border-b border-[#9aa68c] text-sm font-semibold">Get to know us <Icon name="arrow" /></button>
            </div>
          </div>
        </section>
        <HomeGallery />
        <LocationSection />
        <Testimonials />
      </>}
      {page === 'about' && <section className="mx-auto max-w-[1224px] px-6 py-16"><p className={eyebrow}>Our story</p><h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight tracking-tight">Building homes.<br />Nurturing belonging.</h1><div className="mt-12 grid items-center gap-12 md:grid-cols-2"><Photo src={hero} alt="Aarav's nature-inspired residential design" className="h-96 w-full rounded-lg object-cover" /><div><h2 className="font-display text-3xl">Rooted in Bengaluru.<br />Inspired by the way you live.</h2><p className="mt-6 text-base leading-8 text-[#626d60]">Aarav Spaces is a concept for an Indian residential developer with a simple belief: a home should enrich everyday life. Our approach brings together thoughtful architecture, connected neighbourhoods, and a little more room for nature.</p><p className="mt-4 text-base leading-8 text-[#626d60]">From the first conversation to the keys in your hand, clarity, care and craftsmanship guide every step.</p><p className="mt-5 text-xs text-[#73796d]">This is a demonstration website. Company history, metrics, and projects are illustrative.</p><button onClick={explore} className={`${primary} mt-7`}>Discover our projects <Icon name="arrow" /></button></div></div></section>}
      {page === 'project' && <>
        <section className="mx-auto max-w-[1224px] px-6 pb-8 pt-10 lg:px-0"><button onClick={explore} className="min-h-11 text-sm text-[#68735d]">← Back to our projects</button><div className="mt-4 flex flex-wrap items-end justify-between gap-6"><div><p className={eyebrow}>{project.type} · {project.beds} residences</p><h1 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">{project.name}</h1><p className="mt-4 flex items-center gap-2 text-sm text-[#68735d]"><Icon name="pin" />{project.area}</p></div><button onClick={() => go('contact')} className={primary}>Book a site visit <Icon name="arrow" /></button></div><Photo src={project.image} alt={project.name} className="mt-8 h-[420px] w-full rounded-lg object-cover" /></section>
        <div className="mx-auto max-w-[1224px] px-6 pb-10 lg:px-0">
          <nav aria-label="Jump to project section" className="sticky top-0 z-10 -mx-6 flex flex-wrap gap-x-2 border-y border-[#dde1d4] bg-[#fcfbf8]/95 px-4 py-2 backdrop-blur-sm lg:mx-0 lg:rounded-lg lg:border lg:px-3">
            <span className="hidden items-center border-r border-[#dce1d3] px-4 text-xs font-semibold uppercase tracking-widest text-[#637454] xl:flex">Explore project</span>
            {projectSections.map((name, i) => <a key={name} href={`#${projectSectionId(name)}`} className="inline-flex min-h-11 items-center gap-2 rounded px-3 text-sm font-medium text-[#445c40] hover:bg-[#e9eddf]"><span className="text-xs text-[#657452]">0{i + 1}</span>{name}<span aria-hidden="true" className="ml-1 text-[#657452]">↓</span></a>)}
          </nav>
          {projectSections.map((tab, index) => <section key={tab} id={projectSectionId(tab)} aria-labelledby={`${projectSectionId(tab)}-title`} className="scroll-mt-44 border-b border-[#dde1d4] py-12 last:border-0 md:scroll-mt-28 md:py-16">
            <div className="mb-7 flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4dcc8] bg-[#eef0e7] text-xs font-medium text-[#536b43]">0{index + 1}</span><h2 id={`${projectSectionId(tab)}-title`} className="text-sm font-semibold uppercase tracking-[0.14em] text-[#536b43]">{tab}</h2><span className="h-px flex-1 bg-[#e2e6d9]" /></div>
            {tab === 'About project' && <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]"><div><p className={eyebrow}>A life, beautifully balanced</p><h2 className="mt-4 font-display text-3xl">Your everyday escape.</h2><p className="mt-5 max-w-2xl text-base leading-8 text-[#67715f]">Welcome to {project.name}, a thoughtfully planned community in {project.area}. Find sunlit living spaces, generous balconies, and landscaped gardens, with everyday conveniences close to home.</p><div className="mt-7 grid grid-cols-2 gap-5">{['Landscaped gardens', 'Residents’ clubhouse', 'Swimming pool', 'Children’s play area', 'Fitness studio', '24/7 security'].map(a => <p key={a} className="flex items-center gap-2 text-sm"><Icon name="check" className="w-4 text-[#6e8158]" />{a}</p>)}</div></div><div className="rounded-lg bg-[#eef0e7] p-7"><h3 className="font-display text-xl">At a glance</h3>{[['Configuration', project.beds], ['Area range', `${project.size} sq. ft.`], ['Starting price', project.price], ['Project status', project.type]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-[#d8decc] py-4 text-sm"><span className="text-[#65705b]">{k}</span><strong className="font-medium">{v}</strong></div>)}<p className="mt-4 text-xs leading-5 text-[#66715f]">Concept development. Confirm approvals, specifications and RERA details before purchase.</p></div></div>}
            {tab === 'Gallery' && <><h2 className="mb-6 font-display text-3xl">A closer look at life here.</h2><div className="grid gap-5 md:grid-cols-3">{projects.map((p, i) => <div key={p.name}><Photo src={p.image} alt={['Exterior architecture', 'Living spaces inspiration', 'Interior finishes inspiration'][i]} className="h-64 w-full rounded-lg object-cover" /><p className="mt-3 text-sm">{['Exterior architecture', 'Living spaces · inspiration', 'Interior finishes · inspiration'][i]}</p></div>)}</div></>}
            {tab === 'Construction timeline' && <ConstructionTimeline key={selected} slug={projectSlugs[selected]} />}
            {tab === 'Dimensions' && <ProjectDimensions projectIndex={selected} />}
            {(tab === 'Floor plan' || tab === '2D view') && <><div className="flex flex-wrap justify-between gap-4"><h2 className="font-display text-3xl">Thoughtfully planned, room by room.</h2><select aria-label="Apartment configuration" value={bedroom} onChange={e => setBedroom(e.target.value)} className="min-h-11 rounded border border-[#cbd3bf] bg-white px-4"><option>2 BHK</option><option>3 BHK</option></select></div><div className="mt-7 grid items-center gap-8 rounded-lg bg-[#f0f1e9] p-6 md:grid-cols-[1.6fr_1fr]"><svg viewBox="0 0 620 430" className="mx-auto w-full max-w-xl" role="img" aria-label={`Illustrative ${bedroom} floor plan`}><rect x="40" y="25" width="540" height="365" fill="#fffef6" stroke="#354c39" strokeWidth="6"/>{[[40,25,220,170,'BEDROOM 01','12′ × 14′'],[260,25,180,170,bedroom === '3 BHK' ? 'BEDROOM 03' : 'KITCHEN','10′ × 12′'],[440,25,140,170,'BATH','7′ × 8′'],[40,195,220,195,'BEDROOM 02','12′ × 13′'],[260,195,320,195,'LIVING & DINING','18′ × 16′']].map(([x,y,w,h,label,size]) => <g key={label}><rect x={x} y={y} width={w} height={h} fill="none" stroke="#354c39" strokeWidth="3"/><text x={Number(x)+Number(w)/2} y={Number(y)+Number(h)/2} textAnchor="middle" fill="#354c39" fontSize="13" fontFamily="sans-serif">{label}</text><text x={Number(x)+Number(w)/2} y={Number(y)+Number(h)/2+24} textAnchor="middle" fill="#69745c" fontSize="12">{size}</text></g>)}<rect x="280" y="390" width="280" height="30" fill="#dbe2ca" stroke="#354c39" strokeWidth="3"/><text x="420" y="410" textAnchor="middle" fontSize="12" fill="#354c39">BALCONY</text></svg><div><p className={eyebrow}>{bedroom} residence</p><h3 className="mt-3 font-display text-3xl">{bedroom === '2 BHK' ? '1,250' : '1,850'} sq. ft.</h3><p className="mt-4 text-sm leading-7 text-[#65715b]">Natural light, well-defined living spaces and a private balcony, brought together in an efficient layout.</p><p className="mt-5 text-xs leading-5 text-[#65715b]">Conceptual 2D diagram, not to scale. Room dimensions are illustrative and not a construction drawing.</p></div></div></>}
            {tab === '3D view' && <UnitPlans key={selected} projectIndex={selected} />}
          </section>)}
        </div>
      </>}
      {page === 'contact' && <section className="mx-auto grid max-w-[1224px] gap-14 px-6 py-16 md:grid-cols-2 lg:px-0"><div><p className={eyebrow}>Let’s find your home</p><h1 className="mt-4 font-display text-5xl leading-tight tracking-tight">A new beginning.<br />One conversation away.</h1><p className="mt-6 max-w-md text-base leading-8 text-[#65715b]">Tell us what you’re looking for. Explore your options or plan a visit to a place you could call home.</p><div className="mt-10 space-y-6">{[['pin', 'Visit our experience centre', 'Whitefield, Bengaluru, Karnataka'], ['phone', 'Speak to our team', '+91 80 4567 8900'], ['sun', 'We’re here for you', 'Monday – Saturday · 9:30 am – 6:30 pm']].map(([icon, title, text]) => <div key={title} className="flex gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e9eddf]"><Icon name={icon} /></span><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-2 text-sm text-[#65715b]">{text}</p></div></div>)}</div><p className="mt-8 text-xs text-[#65715b]">Demonstration contact details — no live sales office is connected.</p></div><form onSubmit={e => { e.preventDefault(); setSent(true) }} className="rounded-xl border border-[#e1e5d7] bg-white p-7 sm:p-9"><h2 className="font-display text-2xl">Come, discover your next chapter.</h2><p className="mt-3 text-sm leading-6 text-[#65715b]">Book a site visit or ask us a question.</p><div className="mt-7 space-y-5"><label className="block text-sm">Your name<input required name="name" placeholder="Full name" className="mt-2 min-h-12 w-full rounded border border-[#d6dccd] px-4" /></label><label className="block text-sm">Email address<input required type="email" name="email" placeholder="you@example.com" className="mt-2 min-h-12 w-full rounded border border-[#d6dccd] px-4" /></label><label className="block text-sm">Phone number<input required type="tel" pattern="[+0-9 ()-]{10,16}" name="phone" placeholder="+91" className="mt-2 min-h-12 w-full rounded border border-[#d6dccd] px-4" /></label><label className="block text-sm">I’m interested in<select defaultValue={projects[selected].name} className="mt-2 min-h-12 w-full rounded border border-[#d6dccd] bg-white px-4">{projects.map(p => <option key={p.name}>{p.name}</option>)}</select></label><label className="block text-sm">Preferred site visit date<input type="date" required min={new Date().toLocaleDateString('en-CA')} className="mt-2 min-h-12 w-full rounded border border-[#d6dccd] px-4" /></label><button className={`${primary} w-full`} type="submit">Request a site visit <Icon name="arrow" /></button></div><p className="mt-4 text-xs leading-5 text-[#65715b]">Preview only. This form keeps your request in the current session; it does not send your details.</p>{sent && <div role="status" className="mt-5 rounded bg-[#edf2e4] p-4 text-sm leading-6">Your visit request is recorded in this preview. No email or booking has been sent. Contact the developer directly to confirm a visit.</div>}</form></section>}
      {page === 'notFound' && <section className="mx-auto max-w-[1224px] px-6 py-24"><p className={eyebrow}>404 · Page not found</p><h1 className="mt-4 font-display text-5xl">Let’s get you back home.</h1><p className="mt-6 text-base text-[#626d60]">This address doesn’t exist. Explore our homes or return to the home page.</p><Link to="/" className={`${primary} mt-8`}>Back to home <Icon name="arrow" /></Link></section>}
      {page !== 'contact' && page !== 'notFound' && <section aria-labelledby="visit-invitation-title" className="mx-auto max-w-[1320px] px-6 py-16 lg:px-12">
        <div className="relative isolate grid overflow-hidden rounded-2xl bg-[#263f32] text-[#fffdf5] md:grid-cols-[1.15fr_1fr]">
          <svg className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[650px] w-[650px] text-[#789065]" viewBox="0 0 650 650" fill="none" aria-hidden="true"><circle cx="325" cy="325" r="300" stroke="currentColor" strokeOpacity=".22" /><circle cx="325" cy="325" r="245" stroke="currentColor" strokeOpacity=".18" /><circle cx="325" cy="325" r="190" stroke="currentColor" strokeOpacity=".16" /></svg>
          <div className="flex flex-col items-start justify-center px-7 py-12 sm:px-12 sm:py-14 lg:px-14">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em] text-[#d5e0c7]"><span className="h-px w-7 bg-[#b9c79d]" />Your next chapter starts here</p>
            <h2 id="visit-invitation-title" className="mt-7 max-w-lg font-display text-[38px] font-medium leading-[1.15] tracking-[-1.5px] sm:text-[46px] lg:text-[50px]">You’ve seen the spaces.<br /><span className="text-[#d0dcb9]">Now feel the place.</span></h2>
            <p className="mt-6 max-w-sm text-base leading-7 text-[#e0e7d7]">Walk the greens. Picture your mornings.<br />Some things are better experienced in person.</p>
            <button onClick={() => go('contact')} className="group mt-8 inline-flex min-h-14 items-center gap-5 rounded-md bg-[#e4ebd4] py-2 pl-6 pr-3 text-sm font-semibold text-[#263f32] transition-colors hover:bg-[#f5f7ec]">Come find your feeling of home<span className="flex h-10 w-10 items-center justify-center rounded bg-[#263f32] text-white"><Icon name="arrow" className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" /></span></button>
            <p className="mt-4 text-sm text-[#d5e0c7]">Explore the neighbourhood. Ask us anything.</p>
          </div>
          <div className="relative mx-7 mb-8 min-w-0 sm:mx-12 md:mb-0 md:ml-0 md:mr-9 md:mt-10 lg:mr-12">
            <div className="relative h-[310px] overflow-hidden rounded-t-[180px] rounded-b-lg border border-[#8ea17c] sm:h-[360px] md:h-full md:min-h-[460px] md:rounded-b-none">
              <Photo src="/images/landscape-pavilion.png" alt="Sunlit walking path leading through lush gardens to a timber pavilion" className="h-full w-full object-cover object-[65%_center] md:absolute" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14291f] via-transparent to-transparent" />
              <div className="absolute bottom-7 left-6 right-6">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#c5d4b5] bg-[#263f32] text-[#e4ebd4]"><Icon name="leaf" /></span>
                <p className="font-display text-xl font-medium text-white">A little closer to your kind of life.</p>
                <p className="mt-2 text-xs text-[#e0e7d7]">The Grove Residences · Artist’s impression</p>
              </div>
            </div>
          </div>
        </div>
      </section>}
    </main>
    <footer className="border-t border-[#e3e6dc] px-6 pb-7 pt-10"><div className="mx-auto flex max-w-[1224px] flex-wrap items-start justify-between gap-8"><div><p className="font-display text-xl font-bold tracking-[.13em]">AARAV <span className="text-xs font-medium tracking-[.18em]">SPACES</span></p><p className="mt-3 text-sm text-[#6e7765]">Thoughtfully built. Beautifully lived.</p></div><div className="flex flex-wrap items-center gap-6 text-sm">{[['home', 'Home'], ['about', 'About us'], ['contact', 'Contact us']].map(([p, label]) => <button key={p} onClick={() => go(p as Page)} className="min-h-11">{label}</button>)}<button onClick={explore} className="min-h-11">Our projects</button><CmsAdminLink /></div></div><div className="mx-auto mt-8 flex max-w-[1224px] flex-wrap justify-between gap-3 border-t border-[#e3e6dc] pt-6 text-xs text-[#6d7664]"><p>© {new Date().getFullYear()} Aarav Spaces. Concept website.</p><p>Made for a life well lived. · Bengaluru, India</p></div></footer>
  </div>
}
