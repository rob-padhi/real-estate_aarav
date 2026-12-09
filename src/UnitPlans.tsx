import { useRef, useState } from 'react'
import { demoUnitSets, formatINR, type ProjectUnit as Unit } from './projectUnits'

function Plan({ unit }: { unit: Unit }) {
  const beds = unit.bhk
  return <svg viewBox="0 0 600 430" className="h-full w-full" role="img" aria-label={`Illustrative furnished isometric ${beds} bedroom plan for unit ${unit.id}`}>
    <ellipse cx="305" cy="335" rx="225" ry="35" fill="#e7e9e1" />
    <g transform={`translate(${unit.facing === 'West' ? '310' : '300'} 55) matrix(.88 .43 -.88 .43 0 0)`}>
      <path d="M0 0H300V270H0Z" fill="#b8b5a7" transform="translate(0 14)" />
      <rect width="300" height="270" fill="#e5d4b6" stroke="#64725c" strokeWidth="2" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M0 ${i * 20}H300`} stroke="#cfbea2" strokeWidth="1" />)}
      <rect x="165" y="128" width="135" height="142" fill="#ede9df" />
      <rect x="0" y="0" width="125" height="120" fill="#eee8da" />
      <rect x="170" y="0" width="130" height="120" fill="#eee8da" />
      <path d="M0 270V0H300V270" fill="none" stroke="#6a7464" strokeWidth="9" />
      <path d="M0 270V0H300V270" transform="translate(0 -13)" fill="none" stroke="#faf9f2" strokeWidth="9" />
      <path d="M125 0V90m0 30H0M170 0v90m0 30h130M165 270v-80m0-30v-40" fill="none" stroke="#7c8574" strokeWidth="6" />
      <path d="M125 0V90m0 30H0M170 0v90m0 30h130M165 270v-80m0-30v-40" transform="translate(0 -9)" fill="none" stroke="#fffdf5" strokeWidth="6" />
      {[{ x: 18, y: 12 }, { x: 188, y: 12 }, ...(beds >= 3 ? [{ x: 185, y: 160 }] : []), ...(beds === 4 ? [{ x: 14, y: 155 }] : [])].map(({ x, y }) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><rect x="0" y="0" width="86" height="96" rx="3" fill="#b39b76" /><rect x="3" y="5" width="80" height="84" rx="3" fill="#f9f7ef" /><rect x="5" y="32" width="76" height="55" rx="2" fill={unit.facing === 'West' ? '#b7bba1' : '#a5b6a2'} /><rect x="8" y="9" width="30" height="17" rx="4" fill="white" /><rect x="45" y="9" width="30" height="17" rx="4" fill="white" /><rect x="-9" y="4" width="7" height="18" fill="#947e5e" /></g>)}
      {beds < 4 && <g transform="translate(16 156)"><rect width="110" height="68" rx="5" fill="#d1d6c7" /><rect x="2" y="1" width="18" height="66" rx="4" fill="#879c82" /><rect x="20" y="1" width="88" height="14" rx="4" fill="#9aaf94" /><rect x="25" y="22" width="34" height="35" rx="3" fill="#e6e6d9" /><rect x="64" y="22" width="34" height="35" rx="3" fill="#e6e6d9" /><rect x="44" y="83" width="50" height="25" rx="6" fill="#a58c65" /></g>}
      {beds === 2 && <g transform="translate(190 165)"><rect width="85" height="12" fill="#aaa18d" /><rect x="68" width="17" height="75" fill="#aaa18d" /><circle cx="35" cy="6" r="5" fill="#4d5b49" /><circle cx="50" cy="6" r="5" fill="#4d5b49" /><rect x="72" y="32" width="10" height="18" fill="#d8e2db" /><rect x="15" y="42" width="34" height="40" rx="7" fill="#baa681" /></g>}
      <rect x="0" y="275" width="160" height="36" fill="#b3bd96" stroke="#687d58" strokeWidth="2" />
      <path d="M0 312h160m-155-36v36m150-36v36" stroke="#697f60" strokeWidth="4" />
      {[12, 143].map(x => <g key={x}><rect x={x} y="284" width="9" height="14" fill="#b38f6a" /><circle cx={x + 4} cy="284" r="11" fill="#67845a" /><circle cx={x + 1} cy="280" r="7" fill="#89a16f" /></g>)}
    </g>
    <text x="28" y="390" fontSize="12" fontFamily="sans-serif" fill="#64725c">CONCEPT 3D · NOT TO SCALE</text>
    <g transform="translate(555 365)" fill="none" stroke="#536b43" strokeWidth="1.5"><path d="M0 30V0m-5 10 5-10 5 10" /><text x="0" y="-7" textAnchor="middle" fill="#536b43" stroke="none" fontSize="12">N</text></g>
  </svg>
}

export default function UnitPlans({ projectIndex }: { projectIndex: number }) {
  const [filter, setFilter] = useState('All units')
  const [active, setActive] = useState<Unit | null>(null)
  const [zoom, setZoom] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const units = demoUnitSets[projectIndex] ?? []
  const filters = ['All units', ...Array.from(new Set(units.map(u => `${u.bhk} BHK`)))]
  const visible = units.filter(u => filter === 'All units' || filter === `${u.bhk} BHK`)
  return <div>
    <div className="flex flex-wrap items-end justify-between gap-6"><div><h2 className="font-display text-3xl tracking-tight">Find the space that fits your life.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-[#626d60]">Explore individual apartment layouts in 3D. Select any unit to take a closer look at its furnished plan.</p></div><div role="group" aria-label="Filter 3D unit plans" className="flex flex-wrap gap-2">{filters.map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`min-h-11 rounded-full border px-4 text-sm font-medium ${filter === f ? 'border-[#294b3c] bg-[#294b3c] text-white' : 'border-[#d7dfca] text-[#52654a] hover:bg-[#edf0e5]'}`}>{f}</button>)}</div></div>
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {visible.map(unit => <article key={unit.id} className="min-w-0">
        <button onClick={() => { setActive(unit); setZoom(false); dialog.current?.showModal() }} aria-label={`Enlarge unit ${unit.id}, ${unit.bhk} BHK, ${unit.area.toLocaleString('en-IN')} square feet`} className="group relative block w-full overflow-hidden rounded-lg border border-[#dce2d2] bg-white text-left transition-shadow hover:shadow-lg">
          <span className="flex flex-wrap items-center justify-between gap-2 bg-[#294b3c] px-4 py-3 text-white"><span className="text-sm font-semibold">Tower 01 <span className="ml-2 font-normal">· Unit {unit.id}</span></span><span className="text-xs">Fifth floor</span></span>
          <div className="aspect-[1.35] p-1 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"><Plan unit={unit} /></div>
          <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-md bg-[#294b3c] text-white"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></svg></span>
        </button>
        <div className="mt-4 flex items-start justify-between gap-3"><div><h3 className="font-display text-2xl font-semibold">{unit.bhk} BHK</h3><p className="mt-1 text-base text-[#626d60]">{unit.area.toLocaleString('en-IN')} sq. ft.</p></div><span className="rounded-full border border-[#dce2d2] px-3 py-1.5 text-xs text-[#52654a]">{unit.facing}-facing concept</span></div>
        <p className="mt-2 text-sm text-[#626d60]">Super built-up area · Unit {unit.id}</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-[#dce2d2] pt-4"><span className="text-sm text-[#626d60]">Unit price*</span><span className="font-display text-xl font-semibold text-[#294b3c]">{formatINR(unit.price)}{unit.price != null && <span className="ml-0.5 text-sm">*</span>}</span></div>
      </article>)}
    </div>
    <p className="mt-7 rounded-lg bg-[#eef0e7] p-4 text-sm leading-6 text-[#626d60]">*Illustrative unit prices. Taxes and registration extra. Unit numbers, floor, orientation and furnished 3D diagrams are conceptual, not approved architectural plans or live availability. Confirm final pricing, dimensions and specifications with the developer.</p>
    <dialog ref={dialog} aria-labelledby="unit-dialog-title" onClose={() => setZoom(false)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl overflow-auto rounded-xl bg-[#fcfbf8] p-0 text-[#233b32] shadow-2xl backdrop:bg-[#14251ce6]">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#dce2d2] bg-[#fcfbf8] px-5 py-4"><div><h3 id="unit-dialog-title" className="font-display text-lg font-semibold">Unit {active?.id} · {active?.bhk} BHK</h3><p className="mt-1 text-sm text-[#626d60]">Tower 01 · Fifth floor · {active?.area.toLocaleString('en-IN')} sq. ft.</p></div><div className="flex gap-2"><button onClick={() => setZoom(!zoom)} aria-pressed={zoom} className="min-h-11 rounded border border-[#d4ddc6] px-3 text-sm">{zoom ? 'Zoom out' : 'Zoom in'}</button><button autoFocus onClick={() => dialog.current?.close()} aria-label="Close unit plan" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4ddc6] text-2xl">×</button></div></div>
      <div className="overflow-auto bg-white"><div className={zoom ? 'w-[150%] min-w-[650px]' : 'w-full'}>{active && <Plan unit={active} />}</div></div>
      {active && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dce2d2] bg-[#eef1e6] px-5 py-4"><span className="text-sm text-[#53634a]">Indicative unit price · Taxes & registration extra</span><strong className="font-display text-2xl font-semibold">{formatINR(active.price)}{active.price != null && <span className="ml-0.5 text-base">*</span>}</strong></div>}
      <p className="border-t border-[#dce2d2] px-5 py-4 text-sm leading-6 text-[#626d60]">Conceptual furnished isometric illustration, not an interactive 3D model. Not to scale.</p>
    </dialog>
  </div>
}
