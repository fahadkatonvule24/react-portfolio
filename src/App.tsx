import { useMemo, useState } from 'react'
import {
  experiences,
  focusAreas,
  playbooks,
  projects,
  signals,
  skillAreas,
  type Focus,
} from './data'

const contactEmail = 'you@portfolio.dev'

export default function App() {
  const [focus, setFocus] = useState<Focus>('frontend')
  const currentFocus = useMemo(() => focusAreas.find((area) => area.id === focus), [focus])
  const filteredProjects = useMemo(
    () => projects.filter((project) => project.focus === focus).slice(0, 3),
    [focus],
  )

  return (
    <div className="page">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <nav className="nav">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            ◉
          </span>
          <div>
            <div className="brand-name">Career Uplift</div>
            <div className="brand-sub">Portfolio-ready React starter</div>
          </div>
        </div>
        <div className="nav-actions">
          <a className="nav-link" href="#projects">
            Work
          </a>
          <a className="nav-link" href="#experience">
            Experience
          </a>
          <a className="nav-link" href="#skills">
            Skills
          </a>
          <a className="nav-button" href={`mailto:${contactEmail}`}>
            Book a 15-min intro
          </a>
        </div>
      </nav>

      <main className="content">
        <section className="hero" id="top">
          <div>
            <p className="eyebrow">Senior frontend / product engineer</p>
            <h1>
              Build interfaces that win offers and ship products with measurable outcomes.
            </h1>
            <p className="lede">
              A portfolio-first experience: curated case studies, impact metrics, and a hiring
              manager friendly narrative. Switch focus areas to tailor the story to the role you
              want next.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                See the work
              </a>
              <a className="button ghost" href="/resume.pdf" download>
                Download resume
              </a>
              <a className="button linkish" href={`mailto:${contactEmail}`}>
                Say hello →
              </a>
            </div>

            <div className="focus-panel">
              <div className="focus-header">
                <p className="eyebrow">Tailor the pitch</p>
                <div className="pill-row">
                  {focusAreas.map((area) => (
                    <button
                      key={area.id}
                      className={`pill ${focus === area.id ? 'pill-active' : ''}`}
                      onClick={() => setFocus(area.id)}
                      type="button"
                    >
                      {area.title}
                    </button>
                  ))}
                </div>
              </div>
              <div className="focus-body">
                <h3>{currentFocus?.title}</h3>
                <p>{currentFocus?.blurb}</p>
                <div className="signal-row">
                  {signals.map((signal) => (
                    <div key={signal.label} className="signal-card">
                      <p className="eyebrow">{signal.label}</p>
                      <div className="signal-value">{signal.value}</div>
                      <p className="signal-detail">{signal.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="flag">Now open for new roles</div>
            <h3>Why this starter helps you land the interview</h3>
            <ul className="hero-list">
              <li>Impact-forward storytelling with metrics and outcomes.</li>
              <li>Role-based focus toggles to mirror the job description.</li>
              <li>Design-forward visuals without a design system dependency.</li>
              <li>Built with React + Vite for fast iteration and easy hosting.</li>
            </ul>
            <p className="small-text">
              Swap in your own stories, links, and resume. Ship to Netlify, Vercel, or GitHub Pages
              in minutes.
            </p>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <div>
              <p className="eyebrow">Case studies · {currentFocus?.title}</p>
              <h2>Work that shows the fit</h2>
              <p className="section-lede">
                Curated projects tailored to the focus you selected. Each highlights craft, product
                thinking, and measurable wins.
              </p>
            </div>
            <a className="button ghost" href="#skills">
              View capability map
            </a>
          </div>

          <div className="card-grid">
            {filteredProjects.map((project) => (
              <article className="card project-card" key={project.title}>
                <div className="card-top">
                  <div className="pill subtle">{project.focus}</div>
                  <h3>{project.title}</h3>
                  <p className="muted">{project.summary}</p>
                </div>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <ul className="metric-list">
                  {project.metrics.map((metric) => (
                    <li key={metric}>
                      <span className="metric-dot" aria-hidden="true" />
                      {metric}
                    </li>
                  ))}
                </ul>
                <div className="card-footer">
                  <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                    View details
                  </a>
                  <span className="chevron" aria-hidden="true">
                    →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-header">
            <div>
              <p className="eyebrow">Experience</p>
              <h2>Impact across teams</h2>
              <p className="section-lede">
                Roles that mix product sense, engineering rigor, and the collaboration habits that
                keep teams moving.
              </p>
            </div>
          </div>
          <div className="timeline">
            {experiences.map((exp) => (
              <article key={exp.company} className="timeline-item">
                <div className="timeline-meta">
                  <p className="eyebrow">{exp.period}</p>
                  <h3>
                    {exp.role} @ {exp.company}
                  </h3>
                  <div className="stack-row">
                    {exp.stack.map((item) => (
                      <span key={item} className="pill subtle">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="impact-list">
                  {exp.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-header">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2>Where I operate best</h2>
              <p className="section-lede">
                Use these as prompts in conversations, interview prep, or the bullets you tailor to a
                role.
              </p>
            </div>
          </div>
          <div className="skill-grid">
            {skillAreas.map((area) => (
              <div key={area.title} className="card skill-card">
                <p className="eyebrow">{area.title}</p>
                <div className="pill-wrap">
                  {area.items.map((item) => (
                    <span key={item} className="pill subtle">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="playbooks">
          <div className="section-header">
            <div>
              <p className="eyebrow">How I work</p>
              <h2>Playbooks you can plug in</h2>
              <p className="section-lede">
                Ready-to-use patterns that keep teams aligned and ship high-quality work quickly.
              </p>
            </div>
          </div>
          <div className="card-grid">
            {playbooks.map((play) => (
              <article key={play.title} className="card playbook-card">
                <h3>{play.title}</h3>
                <ol>
                  {play.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section className="cta" id="contact">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Let’s talk about your roadmap and where I can help.</h2>
            <p className="section-lede">
              Share the role, team goals, and how you measure success. I’ll come prepared with
              tailored stories and a work log you can forward to hiring committees.
            </p>
            <div className="hero-actions">
              <a className="button primary" href={`mailto:${contactEmail}`}>
                Start an intro
              </a>
              <a className="button ghost" href="#projects">
                Revisit case studies
              </a>
            </div>
          </div>
          <div className="cta-card">
            <div className="flag">Ready to ship</div>
            <p className="muted">
              Add your resume to <code>public/resume.pdf</code>, swap in links, and deploy to your
              host of choice. This starter keeps the structure lean so you can focus on telling your
              story.
            </p>
            <div className="signal-row compact">
              {signals.map((signal) => (
                <div key={signal.label} className="signal-card">
                  <p className="eyebrow">{signal.label}</p>
                  <div className="signal-value">{signal.value}</div>
                  <p className="signal-detail">{signal.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
