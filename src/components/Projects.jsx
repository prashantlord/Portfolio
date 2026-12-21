import { Btn, Code, SecHead, wrap } from './ui'

/* Full class strings live in the data so Tailwind can see them. */
const projects = [
  {
    kind: 'Real-time web app',
    title: 'Talkmandu',
    lead: 'A video chat app with shareable meeting rooms and random one-to-one matching.',
    points: [
      'Rooms of up to 4 people over WebRTC, with live text chat.',
      'Random chat matches strangers and lets you skip to the next one.',
    ],
    tags: ['React', 'Node.js', 'Socket.io', 'WebRTC', 'Redis'],
    links: [
      ['Live demo', 'https://omegle-clone-gray.vercel.app'],
      ['Source', 'https://github.com/prashantlord/Talkmandu'],
    ],
    col: 'col-[1/10]',
    cut: 'cut-a',
    fill: 'bg-peach',
  },
  {
    kind: 'Command-line tool',
    title: 'yt-downloader',
    lead: (
      <>
        A global <Code>youtube</Code> command that downloads audio and video from the terminal.
      </>
    ),
    points: [
      <>
        <Code>youtube mp3 {'<url>'}</Code> saves audio. <Code>youtube mp4 {'<url>'}</Code> saves video.
      </>,
      'Quality picker with estimated sizes and a live progress bar.',
    ],
    tags: ['TypeScript', 'Node.js', 'yt-dlp', 'ffmpeg'],
    links: [['Source', 'https://github.com/prashantlord/yt-downloader']],
    col: 'col-[4/13]',
    cut: 'cut-b',
    fill: 'bg-lilac',
  },
]

export default function Projects() {
  return (
    <section className="sheet pt-[84px] pb-24" id="projects">
      <div className={wrap}>
        <SecHead label="01 — Projects" mb="mb-16" size="text-[length:clamp(46px,8vw,104px)]">
          Things I<br />have built
        </SecHead>
        <div className="grid grid-cols-12 gap-x-6 gap-y-16">
          {projects.map((p) => (
            <article
              key={p.title}
              className={`group shape-outline ${p.col} max-[900px]:col-[1/-1]`}
            >
              <div
                className={`${p.cut} ${p.fill} p-[48px_56px_52px] transition-transform duration-200 ease-[steps(2)] group-hover:-translate-x-[4px] group-hover:-translate-y-[4px] max-[900px]:p-[44px_30px_48px]`}
              >
                <span className="inline-block bg-ink py-[6px] pr-[22px] pl-3 font-mono text-[12px] tracking-[.06em] text-cream uppercase">
                  {p.kind}
                </span>
                <h3 className="mt-[22px] mb-4 font-display text-[length:clamp(34px,5vw,56px)] leading-none font-bold [overflow-wrap:anywhere]">
                  {p.title}
                </h3>
                <p className="max-w-[46ch] text-muted">{p.lead}</p>
                <div className="mt-7 grid grid-cols-2 gap-x-[44px] gap-y-5 max-[900px]:grid-cols-1">
                  <ul>
                    {p.points.map((pt, i) => (
                      <li
                        key={i}
                        className="relative pl-6 text-[16.5px] leading-[1.55] before:absolute before:top-[7px] before:left-0 before:h-[12px] before:w-[10px] before:bg-ink before:content-[''] before:cut-bullet [&+li]:mt-3"
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div>
                    <div className="mt-[22px] flex flex-wrap content-start gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="cut-tag inline-block bg-cream px-[14px] py-[5px] font-mono text-[12px]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-[30px] flex flex-wrap gap-3">
                      {p.links.map(([label, href]) => (
                        <Btn key={href} variant="card" href={href}>{label}</Btn>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
