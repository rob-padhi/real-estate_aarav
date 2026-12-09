import { useState } from 'react'

const places = [
  { category: 'Connectivity', name: 'Whitefield (Kadugodi) Metro', detail: 'Purple Line · Bengaluru Metro', query: 'Whitefield Kadugodi Metro Station Bengaluru' },
  { category: 'Connectivity', name: 'Whitefield Railway Station', detail: 'Rail connections across the city and beyond', query: 'Whitefield Railway Station Bengaluru' },
  { category: 'Work & business', name: 'International Tech Park', detail: 'ITPL · Established business destination', query: 'International Tech Park Bangalore Whitefield' },
  { category: 'Work & business', name: 'EPIP Zone', detail: 'Whitefield’s technology and business district', query: 'EPIP Zone Whitefield Bengaluru' },
  { category: 'Everyday living', name: 'Manipal Hospital Whitefield', detail: 'Healthcare · Whitefield', query: 'Manipal Hospital Whitefield Bengaluru' },
  { category: 'Everyday living', name: 'Phoenix Marketcity', detail: 'Shopping, dining and entertainment · Mahadevapura', query: 'Phoenix Marketcity Bengaluru' },
  { category: 'Everyday living', name: 'Deens Academy', detail: 'Education · ECC Road, Whitefield', query: 'Deens Academy ECC Road Whitefield Bengaluru' },
]
const categories = ['Connectivity', 'Work & business', 'Everyday living']
const area = { name: 'Whitefield, Bengaluru', query: 'Whitefield Bengaluru Karnataka' }

function Pin({ className = '' }: { className?: string }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
}

export default function LocationSection() {
  const [category, setCategory] = useState(categories[0])
  const [selected, setSelected] = useState(area)
  const [mapError, setMapError] = useState(false)
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.query)}`
  return <section aria-labelledby="location-heading" className="border-y border-[#e4e7dc] bg-[#f1f3eb] py-16">
    <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#607452]">Your location</p><h2 id="location-heading" className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-[36px]">A world around your home.</h2><p className="mt-4 max-w-xl text-base leading-7 text-[#626d60]">Work, well-being and your everyday favourites. Get to know the neighbourhood around Whitefield.</p></div>
        <div className="flex items-center gap-3 rounded-full border border-[#d8dfcb] bg-[#fcfbf8] px-4 py-3 text-sm font-medium"><Pin className="text-[#607452]" />Whitefield, Bengaluru</div>
      </div>
      <div className="mt-9 grid overflow-hidden rounded-xl border border-[#dbe1d1] bg-[#fcfbf8] lg:grid-cols-[1.35fr_1fr]">
        <div className="flex min-w-0 flex-col border-b border-[#dbe1d1] lg:border-b-0 lg:border-r">
          <div className="flex min-h-18 flex-wrap items-center justify-between gap-2 px-5 py-4">
            <p className="flex items-center gap-2 text-sm font-medium" aria-live="polite"><Pin className="shrink-0 text-[#607452]" />{selected.name}</p>
            <button onClick={() => { setSelected(area); setMapError(false) }} className="min-h-11 rounded px-3 text-sm font-semibold underline decoration-[#9eae8d] underline-offset-4 hover:bg-[#edf0e5]">Reset map</button>
          </div>
          {mapError ? <div role="status" className="flex min-h-[380px] flex-1 items-center justify-center bg-[#e5ebdc] p-8 text-center text-sm leading-7">The map couldn’t load. Use “Open in Google Maps” below to explore this location.</div> : <iframe key={selected.query} title={`Map of ${selected.name}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(selected.query)}&z=14&output=embed`} className="min-h-[380px] w-full flex-1 border-0 sm:min-h-[430px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" onError={() => setMapError(true)} allowFullScreen />}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dbe1d1] px-5 py-3"><span className="text-sm text-[#626d60]">Neighbourhood overview · Not a project pin</span><a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-[#9eae8d] underline-offset-4">Open in Google Maps <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#607452]">Connected to what matters</p>
          <h3 className="mt-3 font-display text-2xl font-semibold">Your everyday, within reach.</h3>
          <div role="group" aria-label="Filter nearby places" className="mt-6 flex flex-wrap gap-2">{categories.map(c => <button key={c} onClick={() => { setCategory(c); setSelected(area); setMapError(false) }} aria-pressed={category === c} className={`min-h-11 rounded-full border px-3 text-sm font-medium ${category === c ? 'border-[#294b3c] bg-[#294b3c] text-white' : 'border-[#d4ddc6] text-[#53634a] hover:bg-[#e9eddf]'}`}>{c}</button>)}</div>
          <div className="mt-4" aria-live="polite">
            {places.filter(p => p.category === category).map(p => <button key={p.name} onClick={() => { setSelected(p); setMapError(false) }} aria-pressed={selected.query === p.query} className={`flex min-h-24 w-full items-center gap-4 border-b border-[#e0e5d6] px-2 py-4 text-left transition-colors hover:bg-[#e9eddf] ${selected.query === p.query ? 'bg-[#e9eddf]' : ''}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4ddc6] bg-[#f0f3e9] text-[#607452]"><Pin /></span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{p.name}</span><span className="mt-1 block text-sm leading-6 text-[#626d60]">{p.detail}</span></span><span aria-hidden="true" className="text-[#607452]">↗</span>
            </button>)}
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-[#626d60]"><span aria-hidden="true" className="text-[#607452]">↖</span> Select a landmark to explore it on the map.</p>
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">{[['Move with the city', 'Explore Purple Line metro and rail connections before planning your commute.'], ['Make room for everyday', 'Discover schools, healthcare, shopping and dining around the wider neighbourhood.'], ['Visit before you decide', 'Check your preferred routes at peak hours and confirm the exact project address with the developer.']].map(([title, text]) => <div key={title} className="border-l-2 border-[#a8b793] pl-4"><h3 className="text-sm font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#626d60]">{text}</p></div>)}</div>
      <p className="mt-6 text-sm leading-6 text-[#626d60]">Illustrative area guide for The Grove Residences. Exact project coordinates are not supplied; distances and travel times are not claimed. Maps require an internet connection; if the embed is unavailable, use the Google Maps link.</p>
    </div>
  </section>
}
