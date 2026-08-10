import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-white/10 dark:bg-navy-950">
      <div className="site-container grid gap-10 md:grid-cols-[1.4fr_.8fr_.8fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            {profile.name} · Technical Project Management · Agile Delivery · Cross-Functional Software Coordination
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <div className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link to="/projects">Projects</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/about">About</Link>
            <Link to="/insights">Insights</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4">Connect</p>
          <a className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-brand-600 dark:text-slate-200 dark:hover:text-brand-400" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} />
          </a>
          <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{profile.availability}</p>
        </div>
      </div>
      <div className="site-container mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Dairo Esther Odunayo.</span>
        <span>Technical delivery, clearly evidenced.</span>
      </div>
    </footer>
  )
}
