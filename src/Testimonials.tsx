import { useRef, useState } from 'react'

const stories = [
  { name: 'Priya Sharma', project: 'The Grove Residences', title: 'A home that feels like us.', quote: 'The natural light and open spaces were what won us over. We could picture slow mornings on the balcony from our very first visit.', video: true },
  { name: 'Rohan Mehta', project: 'Aaranya Parkside', title: 'Thoughtful, down to the details.', quote: 'From the practical layout to the green spaces, every detail feels considered. There’s room for our family to grow, without leaving the city behind.', video: false },
  { name: 'Ananya Rao', project: 'The Palm Court', title: 'More than a new address.', quote: 'What we love most is the sense of community. Evening walks, friendly neighbours, and a peaceful corner to come home to — it’s the little things.', video: true },
  { name: 'Vikram Nair', project: 'The Grove Residences', title: 'Confidence at every step.', quote: 'Clear conversations and a team that took the time to answer our questions made choosing our first home feel a little less overwhelming.', video: false },
]

function Portrait({ index, className }: { index: number; className: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`${className} flex items-center justify-center bg-[#e9eddf] text-xl font-semibold`} aria-label="Portrait unavailable">{stories[index].name.split(' ').map(n => n[0]).join('')}</div>
    : <img src={`/images/resident-${index + 1}.webp`} alt={`Generated Indian homeowner portrait for ${stories[index].name}'s sample story`} loading="lazy" onError={() => setFailed(true)} className={className} />
}

export default function Testimonials() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState(0)
  const story = stories[active]
  return <section aria-labelledby="testimonials-title" className="mx-auto max-w-[1320px] px-6 pb-4 pt-16 lg:px-12">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#607452]">The feeling of belonging</p><h2 id="testimonials-title" className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-[36px]">Every home has a story.</h2><p className="mt-3 text-sm text-[#65715b]">Little moments. New beginnings. A place to make your own.</p></div>
      <span className="rounded-full border border-[#dce2d2] bg-[#f0f2e9] px-4 py-2 text-xs font-medium text-[#4b6140]">Homeowner stories · Preview</span>
    </div>
    <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stories.map((t, i) => <article key={t.name} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#e1e4da] bg-white">
        <div className="relative h-64 overflow-hidden bg-[#e9eddf]">
          <Portrait index={i} className="h-full w-full object-cover object-[center_30%]" />
          {t.video && <button onClick={() => { setActive(i); dialog.current?.showModal() }} aria-label={`Open video preview for ${t.name}'s sample story`} className="absolute bottom-4 left-4 right-4 flex min-h-12 items-center gap-3 rounded-md bg-[#203c2ff2] px-4 text-sm font-medium text-white hover:bg-[#183b2a]"><span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#bdcbb4]" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.5 10 6l-7 4.5Z" /></svg></span>Video story preview <span className="ml-auto" aria-hidden="true">↗</span></button>}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <span className="mb-2 font-serif text-4xl leading-none text-[#728257]" aria-hidden="true">“</span>
          <h3 className="font-display text-lg font-semibold leading-7">{t.title}</h3>
          <blockquote className="mt-3 flex-1 text-sm leading-7 text-[#626d60]">{t.quote}</blockquote>
          <div className="mt-6 border-t border-[#e8ebe2] pt-4"><p className="text-sm font-semibold">{t.name}</p><p className="mt-1 text-sm text-[#65715b]">{t.project}</p></div>
        </div>
      </article>)}
    </div>
    <p className="mt-5 max-w-3xl text-sm leading-6 text-[#65715b]">Sample stories with fictional names and generated portraits, not verified customer endorsements. Customer videos will be added when approved footage is available.</p>
    <dialog ref={dialog} aria-labelledby="story-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl bg-[#fcfbf8] p-0 text-[#233b32] shadow-2xl backdrop:bg-[#14251ce6]">
      <div className="flex items-center justify-between gap-4 border-b border-[#e1e4da] px-6 py-4"><h3 id="story-title" className="font-display text-lg font-semibold">{story.name} · Sample story</h3><button autoFocus onClick={() => dialog.current?.close()} aria-label="Close video preview" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#dce2d2] text-2xl hover:bg-[#e9eddf]">×</button></div>
      <div className="grid gap-6 p-6 sm:grid-cols-[150px_1fr]"><Portrait key={active} index={active} className="h-48 w-full rounded-md object-cover object-top" /><div><p className="text-xs font-semibold uppercase tracking-widest text-[#607452]">Video coming soon</p><h4 className="mt-3 font-display text-2xl">{story.title}</h4><p className="mt-4 text-sm leading-7 text-[#626d60]">Approved customer footage hasn’t been provided yet. This preview shows the sample story only; no recorded testimonial is available to play.</p></div></div>
      <blockquote className="mx-6 mb-6 rounded-lg bg-[#edf0e5] p-5 text-base leading-8">“{story.quote}”<footer className="mt-3 text-sm text-[#58664e]">Fictional story · {story.project}</footer></blockquote>
    </dialog>
  </section>
}
