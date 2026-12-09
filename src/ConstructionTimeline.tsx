import { useEffect, useRef, useState } from 'react'

type SitePhoto = { src: string; date: string; caption: string; alt: string }
type GalleryRow = { category?: string; isIllustration?: boolean; capturedAt?: string; caption?: string; image?: { url?: string; alt?: string } }
const monthLabel = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const dateLabel = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

function SiteImage({ photo, large = false }: { photo: SitePhoto; large?: boolean }) {
  const [failed, setFailed] = useState(false)
  const size = large ? 'max-h-[65dvh] w-full object-contain' : 'aspect-[4/3] w-full object-cover'
  return failed ? <div className={`${size} grid min-h-32 place-items-center bg-[#eef0e7] p-4 text-sm`}>Photo unavailable</div> : <img className={size} src={photo.src} alt={photo.alt} loading={large ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

export default function ConstructionTimeline({ slug }: { slug: string }) {
  const cms = import.meta.env.VITE_CMS_URL?.trim()
  const [photos, setPhotos] = useState<SitePhoto[]>([])
  const [status, setStatus] = useState(cms ? 'loading' : 'unconfigured')
  const [attempt, setAttempt] = useState(0)
  const [layout, setLayout] = useState('Gallery')
  const [active, setActive] = useState<SitePhoto | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!cms) return
    const controller = new AbortController()
    async function load() {
      setStatus('loading')
      try {
        const endpoint = new URL('/api/projects', cms)
        endpoint.search = new URLSearchParams({ 'where[slug][equals]': slug, depth: '1', limit: '1', 'select[gallery]': 'true' }).toString()
        const response = await fetch(endpoint, { signal: controller.signal, credentials: 'omit' })
        if (!response.ok) throw new Error('Gallery request failed')
        const data = await response.json() as { docs: { gallery?: GalleryRow[] | null }[] }
        const items = (data.docs[0]?.gallery ?? []).flatMap(row => {
          if (row.category !== 'construction' || row.isIllustration === true || !row.capturedAt || !row.image?.url) return []
          const date = new Date(row.capturedAt)
          if (!Number.isFinite(date.getTime())) return []
          const image = new URL(row.image.url, endpoint.origin)
          if (image.protocol !== 'https:' && !(image.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(image.hostname))) return []
          const caption = row.caption?.trim() || 'Construction site update'
          return [{ src: image.href, date: date.toISOString(), caption, alt: row.image.alt || caption }]
        }).sort((a, b) => b.date.localeCompare(a.date))
        if (!controller.signal.aborted) { setPhotos(items); setStatus('ready') }
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }
    void load()
    return () => controller.abort()
  }, [cms, slug, attempt])

  const groups = new Map<string, SitePhoto[]>()
  for (const photo of photos) {
    const month = photo.date.slice(0, 7)
    const group = groups.get(month) ?? []
    group.push(photo)
    groups.set(month, group)
  }
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><h3 className="font-display text-3xl tracking-tight">From the construction site.</h3><p className="mt-3 max-w-xl text-sm leading-6 text-[#626d60]">Follow progress through dated site photographs, with the latest updates first.</p></div>
      {status === 'ready' && photos.length > 0 && <div role="group" aria-label="Photo layout" className="flex rounded-lg border border-[#dce2d2] bg-[#eef0e7] p-1">{['Gallery', 'List'].map(value => <button key={value} onClick={() => setLayout(value)} aria-pressed={layout === value} className={`min-h-11 rounded-md px-4 text-sm font-semibold ${layout === value ? 'bg-[#294b3c] text-white' : 'hover:bg-white'}`}>{value}</button>)}</div>}
    </div>
    {(status !== 'ready' || !photos.length) && <div className="mt-7 rounded-xl border border-[#dce2d2] bg-[#f0f2e9] p-6 sm:p-8" aria-live="polite">
      <p className="font-display text-lg font-semibold">{status === 'loading' ? 'Loading construction updates…' : status === 'error' ? 'Construction photos couldn’t load.' : 'No construction photos available yet.'}</p>
      <p className="mt-2 text-sm leading-6 text-[#53634a]">{status === 'error' ? 'Try again to check for the latest site updates.' : status === 'loading' ? 'Checking for published site photos.' : 'Dated site photographs will appear here once they’re published. Architectural renderings are shown separately in the Gallery.'}</p>
      {status === 'error' && <button onClick={() => setAttempt(n => n + 1)} className="mt-3 min-h-11 rounded-md bg-[#294b3c] px-4 text-sm font-semibold text-white">Try again</button>}
    </div>}
    {status === 'ready' && photos.length > 0 && <ol className="mt-9 space-y-8 border-l border-[#ced9bf] pl-5 sm:pl-8">{Array.from(groups, ([month, items]) => <li key={month} className="relative">
      <span aria-hidden="true" className="absolute -left-[25px] top-2 h-2.5 w-2.5 rounded-full bg-[#617952] ring-4 ring-[#fcfbf8] sm:-left-[37px]" />
      <div className="mb-4 flex flex-wrap items-center gap-3"><h4 className="font-display text-xl font-semibold"><time dateTime={month}>{monthLabel.format(new Date(items[0].date))}</time></h4><span className="rounded-full bg-[#eef0e7] px-3 py-1 text-xs font-medium">{items.length} {items.length === 1 ? 'photo' : 'photos'}</span></div>
      <div className={layout === 'Gallery' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-3'}>{items.map((photo, i) => <button key={`${photo.src}-${i}`} onClick={() => { setActive(photo); dialog.current?.showModal() }} aria-label={`Enlarge photo: ${photo.caption}, ${dateLabel.format(new Date(photo.date))}`} className={`overflow-hidden rounded-lg border border-[#dce2d2] bg-white text-left hover:border-[#788e68] ${layout === 'List' ? 'grid grid-cols-[5rem_1fr] items-center sm:grid-cols-[8rem_1fr]' : ''}`}>
        <SiteImage photo={photo} /><span className="min-w-0 p-4"><time className="block text-sm text-[#53634a]" dateTime={photo.date}>{dateLabel.format(new Date(photo.date))}</time><span className="mt-1 block break-words text-sm font-semibold">{photo.caption}</span></span>
      </button>)}</div>
    </li>)}</ol>}
    <dialog ref={dialog} aria-labelledby="construction-photo-title" className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl overflow-auto rounded-xl bg-[#fcfbf8] p-0 text-[#233b32] backdrop:bg-[#14251ce6]">
      <div className="flex items-center justify-between gap-4 p-5"><h4 id="construction-photo-title" className="min-w-0 break-words font-display text-lg font-semibold">{active?.caption ?? 'Construction photo'}</h4><button autoFocus onClick={() => dialog.current?.close()} aria-label="Close construction photo" className="h-11 w-11 shrink-0 rounded-full border border-[#dce2d2] text-2xl">×</button></div>
      {active && <><SiteImage key={active.src} photo={active} large /><p className="p-5 text-sm">Captured <time dateTime={active.date}>{dateLabel.format(new Date(active.date))}</time></p></>}
    </dialog>
  </div>
}
