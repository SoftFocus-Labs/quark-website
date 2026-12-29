import './App.css'

function GitHubIcon() {
  return (
    <svg
      className="icon-github"
      viewBox="0 0 16 16"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

const GITHUB_URL = 'https://github.com/mattarms27/quark'

const workflowFeatures = [
  {
    title: 'Command palette',
    description: 'Every action, one keystroke away. Just type and go.',
    image: './command-palette.png',
    alt: 'Quark command palette showing available commands and shortcuts',
  },
  {
    title: 'Fuzzy file finder',
    description: 'Jump to any file in your project without taking your hands off the keyboard.',
    image: './fuzzy-file-finder.png',
    alt: 'Quark fuzzy file finder filtering project files',
  },
  {
    title: 'Find in project',
    description: 'Search across your whole codebase with fast, readable results.',
    image: './find-in-project.png',
    alt: 'Quark find in project panel showing search results across files',
  },
  {
    title: 'Split panes & multiple cursors',
    description: 'Work the way your brain works — side by side, with edits in all the right places.',
    image: './split-panes-multiple-cursors.png',
    alt: 'Quark editor with split panes and multiple cursors active',
  },
]

const agentHighlights = [
  {
    title: 'Your provider, your call',
    description:
      'Bring the tools you already trust. Quark works with Claude Code, Codex, and OpenCode, so you can pick the right model for the job.',
    image: './agents-model-menu.png',
    alt: 'Quark agent panel showing model and provider selection menu',
  },
  {
    title: 'Changes you can see',
    description:
      'Watch files light up as agents work. Every edit is visible, reviewable, and right where you expect it.',
    image: './agents-changed-files-glow.png',
    alt: 'Quark editor showing changed files highlighted while an agent works',
  },
]

function App() {
  return (
    <div className="site">
      <header className="nav">
        <div className="container nav__inner">
          <a className="nav__brand" href="#top" aria-label="Quark home">
            <span className="nav__mark" aria-hidden="true">
              Q
            </span>
            <span className="nav__name">Quark</span>
          </a>
          <nav className="nav__links" aria-label="Primary">
            <a href="#agentic">AI Features</a>
            <a href="#workflow">Workflow</a>
            <a href="#customize">Customize</a>
            <a className="nav__cta" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero__inner">
            <h1 className="hero__title">
              The hackable editor,
              <span className="hero__title-accent"> evolved.</span>
            </h1>
            <p className="hero__lead">
              Quark keeps the speed, craft, and hackability that made Atom a favorite &mdash; and
              brings it forward with built-in agentic tools, a real terminal, and a workflow that
              feels alive.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#agentic">
                See what&apos;s new
              </a>
              <a className="button button--secondary" href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </div>
            <p className="hero__note">
              Built for developers who never stopped loving Atom.
            </p>
          </div>

          <div className="container hero__media">
            <div className="window">
              <img
                src="./editor-overview.png"
                alt="Quark editor showing project files, code editor, and agent panel"
                className="window__image"
                width={2880}
                height={1758}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Highlights">
          <div className="container proof__inner">
            <div className="proof__item">
              <p className="proof__value">Atom DNA</p>
              <p className="proof__label">The hackable feel you remember, thoughtfully carried forward.</p>
            </div>
            <div className="proof__item">
              <p className="proof__value">Agent-ready</p>
              <p className="proof__label">Claude Code, Codex, and OpenCode &mdash; built right in.</p>
            </div>
            <div className="proof__item">
              <p className="proof__value">Still yours</p>
              <p className="proof__label">Shortcuts, themes, and a workflow you can make your own.</p>
            </div>
          </div>
        </section>

        <section className="feature feature--agentic" id="agentic">
          <div className="container">
            <div className="feature__intro feature__intro--split">
              <div>
                <p className="section-label">Agentic coding</p>
                <h2 className="section-heading">
                  An editor that works
                  <span className="text-accent"> with you.</span>
                </h2>
              </div>
              <p className="section-lead feature__lead">
                Other forks kept the editor. Quark kept the momentum. Bring modern agentic coding
                into the place you already write code &mdash; with support for Claude Code, Codex,
                and OpenCode out of the box.
              </p>
            </div>

            <div className="window window--feature">
              <img
                src="./agents-working-on-task.png"
                alt="Quark editor with an AI agent actively working on a coding task"
                className="window__image"
                width={2880}
                height={1758}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="agent-grid">
              <div className="agent-grid__copy">
                <p className="agent-grid__kicker">Developer experience with personality</p>
                <h3 className="agent-grid__title">Watch it think. Watch it build.</h3>
                <p className="agent-grid__text">
                  Quark doesn&apos;t hide the magic behind a spinner. You can watch agents write code
                  in real time, follow along as they reason through a problem, and step in the
                  moment you have a better idea. It&apos;s pair programming with a bit of spark.
                </p>
                <ul className="check-list">
                  <li>
                    <span className="check-list__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                        <path
                          d="M3 8.5l3.2 3L13 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>Built-in support for Claude Code, Codex, and OpenCode</span>
                  </li>
                  <li>
                    <span className="check-list__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                        <path
                          d="M3 8.5l3.2 3L13 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>See code appear in real time as agents work</span>
                  </li>
                  <li>
                    <span className="check-list__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                        <path
                          d="M3 8.5l3.2 3L13 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>Review changes in context, without leaving your editor</span>
                  </li>
                </ul>
              </div>

              <div className="agent-grid__cards">
                {agentHighlights.map((item) => (
                  <article className="mini-card" key={item.title}>
                    <div className="mini-card__media">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        width={2880}
                        height={1758}
                      />
                    </div>
                    <div className="mini-card__body">
                      <h3 className="mini-card__title">{item.title}</h3>
                      <p className="mini-card__text">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="feature feature--workflow" id="workflow">
          <div className="container">
            <div className="feature__intro">
              <p className="section-label">Workflow</p>
              <h2 className="section-heading">Everything you need. Right where you need it.</h2>
              <p className="section-lead">
                A great editor gets out of the way. Quark brings the tools that matter into one
                focused space &mdash; so you can stay in the flow instead of hunting for it.
              </p>
            </div>

            <div className="workflow-terminal">
              <div className="workflow-terminal__copy">
                <p className="feature-tag">Built-in terminal</p>
                <h3 className="workflow-terminal__title">Your shell, at home in your editor.</h3>
                <p className="workflow-terminal__text">
                  Run commands, ship changes, and keep your context. Quark&apos;s integrated terminal
                  sits right alongside your code, so there&apos;s no window-juggling and no lost
                  momentum.
                </p>
              </div>
              <div className="window window--feature window--compact">
                <img
                  src="./integrated-terminal.png"
                  alt="Quark editor with an integrated terminal panel open"
                  className="window__image"
                  width={2880}
                  height={1758}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="workflow-grid">
              {workflowFeatures.map((item) => (
                <article className="workflow-card" key={item.title}>
                  <div className="workflow-card__media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      width={2880}
                      height={1758}
                    />
                  </div>
                  <div className="workflow-card__body">
                    <h3 className="workflow-card__title">{item.title}</h3>
                    <p className="workflow-card__text">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="feature feature--customize" id="customize">
          <div className="container">
            <div className="feature__intro feature__intro--split">
              <div>
                <p className="section-label">Make it yours</p>
                <h2 className="section-heading">Your editor. Your rules.</h2>
              </div>
              <p className="section-lead feature__lead">
                Quark is built to be shaped by the people who use it. Tweak shortcuts, tune the
                feel, and make the editor fit your hands &mdash; not the other way around.
              </p>
            </div>

            <div className="customize-grid">
              <article className="customize-card customize-card--large">
                <div className="customize-card__media">
                  <img
                    src="./shortcuts-menu.png"
                    alt="Quark shortcuts menu showing customizable keyboard shortcuts"
                    loading="lazy"
                    decoding="async"
                    width={2880}
                    height={1758}
                  />
                </div>
                <div className="customize-card__body">
                  <p className="feature-tag">Custom shortcuts</p>
                  <h3 className="customize-card__title">Shortcuts that match your muscle memory.</h3>
                  <p className="customize-card__text">
                    Remap commands, build your own flow, and keep your hands moving. Quark makes it
                    easy to shape the editor around the way you work.
                  </p>
                </div>
              </article>

              <article className="customize-card">
                <div className="customize-card__media">
                  <img
                    src="./shortcuts-add-dialog.png"
                    alt="Quark dialog for adding a custom keyboard shortcut"
                    loading="lazy"
                    decoding="async"
                    width={2880}
                    height={1758}
                  />
                </div>
                <div className="customize-card__body">
                  <h3 className="customize-card__title">Add your own, in seconds.</h3>
                  <p className="customize-card__text">
                    A simple shortcut editor means less setup and more building.
                  </p>
                </div>
              </article>

              <article className="customize-card">
                <div className="customize-card__media">
                  <img
                    src="./light-theme.png"
                    alt="Quark editor shown in a light theme"
                    loading="lazy"
                    decoding="async"
                    width={2880}
                    height={1758}
                  />
                </div>
                <div className="customize-card__body">
                  <h3 className="customize-card__title">Dark, light, or somewhere in between.</h3>
                  <p className="customize-card__text">
                    Quark feels at home in any mood. Pick a look that fits your day.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="container closing__inner">
            <p className="section-label section-label--center">Keep hacking</p>
            <h2 className="closing__title">Some editors deserve a second act.</h2>
            <p className="closing__lead">
              Atom shaped how a generation of developers felt about their tools. Quark is here to
              keep that spirit alive &mdash; with the modern features you actually need.
            </p>
            <div className="hero__actions hero__actions--center">
              <a className="button button--primary" href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a className="button button--secondary" href="#top">
                Back to top
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <span className="nav__mark nav__mark--small" aria-hidden="true">
              Q
            </span>
            <div>
              <p className="footer__name">Quark</p>
              <p className="footer__tagline">A modern fork of Atom.</p>
            </div>
          </div>
          <div className="footer__meta">
            <p>Built with care for the developers who loved Atom.</p>
            <p className="footer__links">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <span aria-hidden="true" className="footer__sep">/</span>
              <span className="footer__note">Not affiliated with GitHub or Atom.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
