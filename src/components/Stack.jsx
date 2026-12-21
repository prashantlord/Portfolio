import { SecHead, wrap } from './ui'

/* Each title has its own color and type, but they share one pointed shape. */
const rows = [
  {
    name: 'Frontend',
    cat: 'bg-peach py-[9px] pr-9 pl-6 font-display text-[21px]',
    items: ['React', 'Tailwind CSS'],
  },
  {
    name: 'Backend',
    cat: 'bg-ink py-[11px] pr-9 pl-6 font-mono text-[17px] tracking-[.1em] text-cream uppercase',
    items: ['Node.js', 'Express', 'TypeScript'],
  },
  {
    name: 'Database',
    cat: 'bg-lilac py-[9px] pr-9 pl-6 font-display text-[21px]',
    items: ['MongoDB', 'Redis'],
  },
  {
    name: 'Deploy',
    cat: 'bg-coral py-[11px] pr-9 pl-6 font-mono text-[18px]',
    items: ['DigitalOcean', 'Nginx'],
  },
]

export default function Stack() {
  return (
    <section className="py-[170px]" id="stack">
      <div className={wrap}>
        <SecHead label="02 — Stack" mb="mb-14" size="text-[length:clamp(46px,8vw,104px)]">
          What I<br />work with
        </SecHead>
        <div className="grid gap-[26px]">
          {rows.map((r, i) => (
            <div
              key={r.name}
              style={{ '--i': i }}
              className="ml-[calc(var(--i)*7%)] flex flex-wrap items-center gap-x-[22px] gap-y-[18px] max-[720px]:ml-0 max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-[10px]"
            >
              <span className="shape-outline-s flex-none">
                <span className={`cut-cat block min-w-[150px] leading-[1.1] font-bold ${r.cat}`}>{r.name}</span>
              </span>
              <div className="shape-outline-s flex flex-wrap gap-[10px]">
                {r.items.map((item) => (
                  <span
                    key={item}
                    className="cut-arrow block bg-cream py-[10px] pr-[26px] pl-4 font-mono text-[15px] transition-transform duration-150 ease-[steps(2)] hover:translate-x-[5px] hover:bg-peach"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
