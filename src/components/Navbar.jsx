import { FileDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { useTheme } from './ThemeProvider'
import { profile } from '../data/content'

const links = [
  ['/projects', 'Projects'],
  ['/experience', 'Experience'],
  ['/about', 'About'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact'],
]

function navClass({ isActive }) {
  return `text-sm font-semibold transition ${isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'}`
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-navy-950/80">
      <div className="site-container flex h-[74px] items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={navClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile.cvUrl ? (
            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="btn-secondary hidden sm:inline-flex">CV <FileDown size={15} /></a>
          ) : (
            <NavLink to="/contact" className="btn-secondary hidden sm:inline-flex">Let&apos;s talk</NavLink>
          )}
          <button onClick={toggleTheme} className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen((value) => !value)} className="icon-button lg:hidden" aria-label="Open menu">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 dark:border-white/10 dark:bg-navy-950 lg:hidden">
          <nav className="site-container flex flex-col gap-4" aria-label="Mobile navigation">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={navClass}>
                {label}
              </NavLink>
            ))}
            {profile.cvUrl ? (
              <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="btn-primary mt-2 justify-center">View CV <FileDown size={15} /></a>
            ) : (
              <NavLink to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">Let&apos;s talk</NavLink>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
