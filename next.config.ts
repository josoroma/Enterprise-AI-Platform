import type { NextConfig } from 'next'

/**
 * GitHub Pages serves this repository from /Enterprise-AI-Platform/, so the
 * deploy workflow sets PAGES_BASE_PATH. Locally it is empty.
 */
const basePath = process.env.PAGES_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  typedRoutes: false,
  experimental: {
    // The Spanish and English editions have separate root layouts, so unmatched
    // URLs need a 404 page that brings its own <html>.
    globalNotFound: true,
    // Versions are pinned on purpose. The upgrade notes would stop builds that
    // an agent runs and tell agents, in AGENTS.md, to follow command output.
    agentUpgrade: false,
  },
  turbopack: { root: import.meta.dirname },
}

export default nextConfig
