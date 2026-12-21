import { Btn, Eyebrow, wrap } from './ui'

export default function Hero() {
  return (
    <section className="pt-14 pb-[130px]">
      <div className={wrap}>
        <div className="mb-7">
          <Eyebrow>Full-stack web developer</Eyebrow>
        </div>
        <h1 className="font-display text-[length:clamp(58px,14vw,184px)] leading-[.88] font-bold tracking-[-.01em]">
          <span className="block">Prashant</span>
          <span className="block pl-[clamp(0px,6vw,90px)]">Shrestha</span>
        </h1>
        <p className="mt-9 max-w-[26ch] font-display text-[length:clamp(24px,3.4vw,40px)] leading-[1.15] font-semibold">Student on paper, full-stack builder in practice. I learn by <mark className="bg-transparent text-inherit shadow-[inset_0_-.3em_0_var(--color-coral)]">shipping</mark> things that actually run.</p>
        <div className="mt-[34px] flex flex-wrap gap-[14px]">
          <span className="shape-outline-s">
            <Btn variant="ink" href="#projects">See projects</Btn>
          </span>
          <span className="shape-outline-s">
            <Btn variant="cream" href="#contact">Contact me</Btn>
          </span>
        </div>
      </div>
    </section>
  )
}
