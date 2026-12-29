import { LATEST_RELEASE_API_URL } from './constants'

export type MacArchitecture = 'arm64' | 'x64'

export type QuarkRelease = {
  version: string
  downloads: Record<MacArchitecture, string | null>
}

type GitHubReleaseAsset = {
  name?: unknown
  browser_download_url?: unknown
}

type GitHubReleaseResponse = {
  tag_name?: unknown
  assets?: unknown
}

type UserAgentData = {
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }>
}

const RELEASE_CACHE_KEY = 'quark:latest-release'

let pendingRelease: Promise<QuarkRelease> | null = null

function isDownloadUrl(value: unknown): value is string | null {
  return value === null || (typeof value === 'string' && value.length > 0)
}

function isQuarkRelease(value: unknown): value is QuarkRelease {
  if (typeof value !== 'object' || value === null) return false
  const { version, downloads } = value as Partial<QuarkRelease>
  if (typeof version !== 'string' || version.length === 0) return false
  if (typeof downloads !== 'object' || downloads === null) return false
  return isDownloadUrl(downloads.arm64) && isDownloadUrl(downloads.x64)
}

function getSessionStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage
  } catch {
    return null
  }
}

function readCachedRelease(): QuarkRelease | null {
  const storage = getSessionStorage()
  if (!storage) return null
  try {
    const cached = storage.getItem(RELEASE_CACHE_KEY)
    if (!cached) return null
    const parsed: unknown = JSON.parse(cached)
    return isQuarkRelease(parsed) ? parsed : null
  } catch {
    return null
  }
}

function cacheRelease(release: QuarkRelease) {
  const storage = getSessionStorage()
  if (!storage) return
  try {
    storage.setItem(RELEASE_CACHE_KEY, JSON.stringify(release))
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

async function requestLatestRelease(): Promise<QuarkRelease> {
  const response = await fetch(LATEST_RELEASE_API_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok) {
    throw new Error(`GitHub release request failed with status ${response.status}`)
  }

  const data = (await response.json()) as GitHubReleaseResponse
  if (typeof data.tag_name !== 'string' || data.tag_name.length === 0) {
    throw new Error('Latest GitHub release has no tag name')
  }

  const assets = Array.isArray(data.assets) ? (data.assets as GitHubReleaseAsset[]) : []
  const findDownloadUrl = (suffix: string) => {
    const asset = assets.find(
      (item) => typeof item?.name === 'string' && item.name.endsWith(suffix),
    )
    return asset && typeof asset.browser_download_url === 'string'
      ? asset.browser_download_url
      : null
  }

  return {
    version: data.tag_name,
    downloads: {
      arm64: findDownloadUrl('-darwin-arm64.dmg'),
      x64: findDownloadUrl('-darwin-x64.dmg'),
    },
  }
}

export function getLatestQuarkRelease(): Promise<QuarkRelease> {
  const cached = readCachedRelease()
  if (cached) return Promise.resolve(cached)

  if (!pendingRelease) {
    pendingRelease = requestLatestRelease()
      .then((release) => {
        cacheRelease(release)
        return release
      })
      .catch((error: unknown) => {
        pendingRelease = null
        throw error
      })
  }

  return pendingRelease
}

/** macOS reports a Mac platform on iPads in desktop mode, so exclude touch devices. */
export function detectIsMac(): boolean {
  if (navigator.maxTouchPoints > 1) return false
  return /mac/i.test(navigator.platform)
}

export async function detectMacArchitecture(): Promise<MacArchitecture> {
  const userAgentData = (navigator as Navigator & { userAgentData?: UserAgentData }).userAgentData
  if (userAgentData?.getHighEntropyValues) {
    try {
      const { architecture } = await userAgentData.getHighEntropyValues(['architecture'])
      if (architecture === 'arm') return 'arm64'
      if (architecture === 'x86') return 'x64'
    } catch {
      // Fall through to the Apple silicon default.
    }
  }
  return 'arm64'
}

export async function detectComputer(): Promise<{ isMac: boolean; architecture: MacArchitecture }> {
  const isMac = detectIsMac()
  const architecture = isMac ? await detectMacArchitecture() : 'arm64'
  return { isMac, architecture }
}
