import { wrap } from './ui'

const links = [
  ['Projects', '#projects'],
  ['Stack', '#stack'],
  ['Contact', '#contact'],
]

export default function Header() {
  return (
    <header className="pointer-events-none sticky top-0 z-40">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-[22px] max-[640px]:justify-center`}>
        <span className="shape-outline-s pointer-events-auto max-[640px]:hidden">
          <a
            className="cut-arrow block bg-cream py-[2px] pr-6 pl-[14px] font-display text-[22px] font-semibold tracking-[.02em] no-underline"
            href="#top"
          >
            prashant.s
          </a>
        </span>
        <nav aria-label="Sections" className="pointer-events-auto flex flex-wrap gap-[10px]">
          {links.map(([label, href]) => (
            <span key={href} className="shape-outline-s">
              <a
                className="cut-arrow block bg-cream py-2 pr-6 pl-[14px] font-mono text-[13px] no-underline transition-transform duration-150 ease-[steps(2)] hover:translate-x-[4px] hover:bg-coral"
                href={href}
              >
                {label}
              </a>
            </span>
          ))}
        </nav>
      </div>
    </header>
  )
}
