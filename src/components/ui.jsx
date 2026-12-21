export const wrap = 'mx-auto max-w-[1100px] px-6'

export function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[13px] tracking-[.08em] uppercase before:size-[10px] before:shrink-0 before:rotate-45 before:bg-current before:content-['']">
      {children}
    </div>
  )
}

/* Section heading: label on top, big pixel title below.
   `mb` and `size` are full Tailwind class strings so the scanner can see them. */
export function SecHead({ label, mb, size, children }) {
  return (
    <div className={`grid gap-[14px] ${mb}`}>
      <Eyebrow>{label}</Eyebrow>
      <h2 className={`font-display font-bold leading-[.95] ${size}`}>{children}</h2>
    </div>
  )
}

const btnBase =
  'cut-arrow inline-block font-mono font-medium no-underline transition-transform duration-150 ease-[steps(2)] hover:translate-x-[5px]'

const btnVariants = {
  ink: 'bg-ink py-[15px] pr-[34px] pl-[22px] text-[14px] text-cream',
  cream: 'bg-cream py-[15px] pr-[34px] pl-[22px] text-[14px] hover:bg-peach',
  card: 'bg-cream py-3 pr-[30px] pl-[18px] text-[13px] hover:bg-coral',
  dark: 'bg-coral py-[14px] pr-[34px] pl-5 text-[14px] text-ink hover:bg-cream',
}

export function Btn({ variant, href, children }) {
  return (
    <a className={`${btnBase} ${btnVariants[variant]}`} href={href}>
      {children}
    </a>
  )
}

export function Code({ children }) {
  return <code className="bg-[rgba(29,23,18,.1)] px-[6px] py-px font-mono text-[.86em]">{children}</code>
}
