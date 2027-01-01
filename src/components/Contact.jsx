import { Btn, SecHead, wrap } from "./ui";

const links = [
  ["Phone", "+977 9806511283", "tel:+9779806511283"],
  ["GitHub", "github.com/prashantlord", "https://github.com/prashantlord"],
  [
    "LinkedIn",
    "linkedin.com/in/prashantshre",
    "https://www.linkedin.com/in/prashantshre",
  ],
];

export default function Contact() {
  return (
    <section
      className="sheet pt-[90px] pb-[110px] text-cream [--sheet:var(--color-ink)]"
      id="contact"
    >
      <div className={wrap}>
        <SecHead
          label="03 — Contact"
          mb="mb-11"
          size="text-[length:clamp(40px,7vw,92px)]"
        >
          Open to
          <br />
          internships and
          <br />
          small projects.
        </SecHead>
        <p className="mb-[34px] max-w-[40ch] text-[20px] text-[#d9d0c0]">
          The fastest way to reach me is email.
        </p>
        <a
          className="inline-block border-b-[6px] border-coral pb-[6px] font-display text-[length:clamp(22px,4.6vw,56px)] leading-[1.1] font-semibold no-underline transition-colors duration-150 ease-[steps(2)] [overflow-wrap:anywhere] hover:text-coral"
          href="mailto:prashants2062@gmail.com"
        >
          prashantshre.dev@gmail.com
        </a>
        <div className="mt-12 flex flex-wrap gap-3">
          {links.map(([label, text, href]) => (
            <Btn key={label} variant="dark" href={href}>
              <small className="block text-[11px] tracking-[.08em] uppercase opacity-70">
                {label}
              </small>
              {text}
            </Btn>
          ))}
        </div>
      </div>
    </section>
  );
}
