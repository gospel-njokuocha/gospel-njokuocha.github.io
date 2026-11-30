import { useEffect, useState } from 'react'
import { Github, Star } from 'lucide-react'
import { GITHUB_USERNAME } from '../config'

// GitHub integration placeholder.
// Set VITE_GITHUB_USERNAME in .env (or Vercel/Netlify env vars) to list your latest public repositories.
export default function GitHubRepos() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState(GITHUB_USERNAME ? 'loading' : 'empty')

  useEffect(() => {
    if (!GITHUB_USERNAME) return undefined
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('GitHub request failed'))))
      .then((data) => {
        setRepos(data.filter((r) => !r.fork))
        setStatus('ready')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('error')
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="mt-16">
      <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-white">
        <Github size={20} className="text-electric" aria-hidden="true" /> GitHub Repositories
      </h3>

      {status === 'ready' && repos.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r) => (
            <li key={r.id}>
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover block h-full p-5"
              >
                <p className="font-mono text-sm text-neon">{r.name}</p>
                <p className="mt-2 text-sm text-muted">{r.description || 'No description yet.'}</p>
                <p className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                  {r.language && <span>{r.language}</span>}
                  <span className="flex items-center gap-1">
                    <Star size={12} aria-hidden="true" /> {r.stargazers_count}
                  </span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      )}

      {status === 'loading' && <p className="text-sm text-muted">Loading repositories…</p>}
      {status === 'error' && (
        <p className="text-sm text-muted">Could not load repositories from GitHub right now.</p>
      )}
      {(status === 'empty' || (status === 'ready' && repos.length === 0)) && (
        <div className="card border-dashed p-6 text-sm text-muted">
          <p>
            GitHub repositories will appear here once connected. Set <code className="font-mono text-neon">VITE_GITHUB_USERNAME</code>{' '}
            in your environment settings (see the README).
          </p>
        </div>
      )}
    </div>
  )
}
