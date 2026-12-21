import { wrap } from './ui'

export default function Footer() {
  return (
    <footer className="pt-[120px] pb-9 font-mono text-[13px] text-cream">
      <div className={`${wrap} flex flex-wrap justify-between gap-[10px]`}>
        <span>© 2026 Prashant Shrestha</span>
        <a className="border-b-2 border-cream no-underline" href="#top">Back to top</a>
      </div>
    </footer>
  )
}
