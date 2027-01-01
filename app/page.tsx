import type { ReactNode } from "react"
import DrumMachine from "@/components/drum-machine"
import ScrollLink from "@/components/scroll-link"
import { JOBS, PHOTOS, PROJECTS } from "@/lib/content"
import { WRITINGS } from "@/lib/writings"

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

export default function Home() {
  return (
    <div className="page">
      <aside>
        <div>
          <h1>Rahul Chavali</h1>
          <nav className="links" aria-label="Elsewhere">
            <Ext href="https://github.com/rschavali02">GitHub</Ext>
            <Ext href="https://www.linkedin.com/in/rahul-chavali/">LinkedIn</Ext>
            <a href="mailto:rahul.chavali1@gmail.com">Email</a>
          </nav>
        </div>
        <DrumMachine />
      </aside>

      <main>
        <div className="bio">
          <p>I love building, trying new things, and meeting people.</p>
          <p>
            As <Ext href="http://www.incompleteideas.net/IncIdeas/BitterLesson.html">models get better and better</Ext>,
            I strongly believe the diffusion of AI and agents in actually useful ways is some of the most important work
            there is. I see the balance of letting people do more of the parts of the job they love and driving real
            impact as truly exciting.
          </p>
          <p>
            Right now I’m a forward deployed engineer at{" "}
            <Ext href="https://www.businesswire.com/news/home/20260511689364/en/Ciridae-Raises-%2420-Million-Led-by-Accel-to-Bring-AI-Transformation-to-Real-Economy-Businesses">
              Ciridae
            </Ext>
            , shipping agents that drive business value. Before that I was at{" "}
            <Ext href="https://www.salesforce.com/company/careers/university/associate-program-manager/">Salesforce</Ext>{" "}
            and <Ext href="https://deepgram.com/">Deepgram</Ext>, and studied math and computer science at WashU.
          </p>
          <p>
            Outside of building, I’m usually <ScrollLink to="outside-of-work">chasing a new hobby</ScrollLink>, watching the Chiefs or Manchester United, playing a
            card game, or enjoying the outdoors.
          </p>
        </div>

        <section>
          <h2>Experience</h2>
          <ul>
            {JOBS.map((job) => (
              <li className="job" key={job.company}>
                <img src={job.logo} alt="" width={28} height={28} />
                <div>
                  <div className="row">
                    <div className="company">
                      <h3>{job.company}</h3>
                      {job.tags?.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="when">{job.dates}</span>
                  </div>
                  <p className="role">{job.role}</p>
                  {job.text.map((line) => (
                    <p className="text" key={line}>
                      {line}
                    </p>
                  ))}
                  {job.shipped && (
                    <ul className="bullets">
                      {job.shipped.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Projects</h2>
          <ul>
            {PROJECTS.map((p) => (
              <li className="entry" key={p.name}>
                <h3>{p.href ? <Ext href={p.href}>{p.name}</Ext> : p.name}</h3>
                <p className="text">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {WRITINGS.length > 0 && (
          <section>
            <h2>Writing</h2>
            <ul>
              {WRITINGS.map((w) => (
                <li className="entry" key={w.href}>
                  <div className="row">
                    <h3>{w.href.startsWith("http") ? <Ext href={w.href}>{w.title}</Ext> : <a href={w.href}>{w.title}</a>}</h3>
                    <span className="when">{[w.date, w.readingTime].filter(Boolean).join(" · ")}</span>
                  </div>
                  {w.blurb && <p className="text">{w.blurb}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="outside-of-work" tabIndex={-1}>
          <h2>Outside of Work</h2>
          <div className="photos">
            {PHOTOS.map((photo) => (
              <figure key={photo.src} className={photo.wide ? "wide" : undefined}>
                <img src={photo.src} alt={photo.caption} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="tries">
            <p>Recent attempts at getting out of my comfort zone:</p>
            <ul className="bullets">
              <li>Learning to surf</li>
              <li>
                Joined a{" "}
                <Ext href="https://www.thevictory.club/sessions?participant=Rahul%20Chavali">morning workout group</Ext>
              </li>
              <li>Volunteered for trash pickup in the Mission</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
