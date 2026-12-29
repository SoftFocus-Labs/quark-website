import './Proof.css'

const highlights = [
  {
    value: 'Atom DNA',
    label: 'The hackable feel you remember, thoughtfully carried forward.',
  },
  {
    value: 'Agent-ready',
    label: 'Claude Code, Codex, and OpenCode — built right in.',
  },
  {
    value: 'Still yours',
    label: 'Shortcuts, themes, and a workflow you can make your own.',
  },
]

export function Proof() {
  return (
    <section className="proof" aria-label="Highlights">
      <div className="container proof__inner">
        {highlights.map((item) => (
          <div className="proof__item" key={item.value}>
            <p className="proof__value">{item.value}</p>
            <p className="proof__label">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
