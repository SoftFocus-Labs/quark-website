import { useEffect, useState } from 'react'
import { GITHUB_RELEASES_URL, GITHUB_URL } from '../../constants'
import {
  detectComputer,
  getLatestQuarkRelease,
  type MacArchitecture,
  type QuarkRelease,
} from '../../download'
import { AppWindow } from '../ui/AppWindow'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import { GitHubIcon } from '../ui/GitHubIcon'
import './Hero.css'

const INSTALL_COMMAND = 'xattr -cr /Applications/Quark.app'

const installSteps = [
  { label: 'Open the disk image.' },
  { label: 'Drag Quark into Applications.' },
  { label: 'Run the command below in the Terminal.', showCommand: true },
  { label: 'Open Quark.' },
]

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3 8.5l3.2 3L13 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

async function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  if (!copied) throw new Error('Copy failed')
}

export function Hero() {
  const [isMac, setIsMac] = useState<boolean | null>(null)
  const [architecture, setArchitecture] = useState<MacArchitecture>('arm64')
  const [release, setRelease] = useState<QuarkRelease | null>(null)
  const [releaseStatus, setReleaseStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [showInstructions, setShowInstructions] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    detectComputer().then((computer) => {
      if (cancelled) return
      setIsMac(computer.isMac)
      setArchitecture(computer.architecture)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    getLatestQuarkRelease()
      .then((latest) => {
        if (cancelled) return
        setRelease(latest)
        setReleaseStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setReleaseStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const downloadUrl = release?.downloads[architecture] ?? GITHUB_RELEASES_URL
  const architectureLabel = architecture === 'x64' ? 'Intel' : 'Apple silicon'

  async function handleCopy() {
    try {
      await copyToClipboard(INSTALL_COMMAND)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">
          The hackable editor,
          <span className="hero__title-accent"> continued.</span>
        </h1>
        <p className="hero__lead">
          Atom was discontinued. It wasn't finished. Quark keeps the speed, craft, and hackability that made Atom a favorite, and
          brings it forward with built-in agentic tools, a real terminal, and workflows that
          feel alive.
        </p>
        <ButtonGroup>
          <Button
            href={downloadUrl}
            onClick={() => {
              if (isMac !== false) setShowInstructions(true)
            }}
          >
            Download for Mac
          </Button>
          <Button href={GITHUB_URL} variant="secondary" external>
            <GitHubIcon />
            <span>GitHub</span>
          </Button>
        </ButtonGroup>
        <p className="hero__download-meta">
          {releaseStatus === 'ready' && release
            ? `${release.version} · ${architectureLabel}`
            : releaseStatus === 'error'
              ? "Couldn't load the latest release."
              : 'Checking for the latest release...'}
        </p>

        {showInstructions && isMac && (
          <div className="hero__install">
            <h2 className="hero__install-title">Install Quark</h2>
            <ol className="hero__install-steps">
              {installSteps.map((step, index) => (
                <li className="hero__install-step" key={step.label}>
                  <span className="hero__install-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="hero__install-content">
                    <span>{step.label}</span>
                    {step.showCommand && (
                      <div className="hero__command">
                        <code>{INSTALL_COMMAND}</code>
                        <button
                          type="button"
                          className={copied ? 'hero__copy hero__copy--copied' : 'hero__copy'}
                          onClick={handleCopy}
                        >
                          {copied ? <CheckIcon /> : <CopyIcon />}
                          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="hero__install-note">
              This is needed because Quark isn't signed with an Apple Developer ID yet.
            </p>
          </div>
        )}
      </div>

      <div className="container hero__media">
        <AppWindow
          src="./editor-overview.png"
          alt="Quark editor showing project files, code editor, and agent panel"
          variant="hero"
        />
      </div>
    </section>
  )
}
