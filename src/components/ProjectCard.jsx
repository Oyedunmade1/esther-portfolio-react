import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function StatusPill({ tone, children }) {
  const toneClasses = {
    live: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300',
    paused: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300',
    product: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300',
  }

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${toneClasses[tone] || toneClasses.product}`}>
      {children}
    </span>
  )
}

function FallbackVisual({ project }) {
  return (
    <div className="relative flex aspect-[16/9] items-end overflow-hidden rounded-[22px] bg-navy-950 p-7">
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-300">{project.type}</p>
        <p className="mt-3 max-w-md font-display text-3xl font-extrabold tracking-[-.04em] text-white">{project.title}</p>
      </div>
    </div>
  )
}

export default function ProjectCard({ project, compact = false }) {
  return (
    <article className="group surface-card h-full overflow-hidden p-3 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-pink dark:hover:border-brand-400/30">
      {project.image ? (
        <div className="relative overflow-hidden rounded-[22px] border border-slate-100 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className={`${compact ? 'aspect-[16/9]' : 'aspect-[16/9]'} w-full object-cover object-top transition duration-500 group-hover:scale-[1.015]`}
          />
          <div className="absolute left-4 top-4">
            <StatusPill tone={project.statusTone}>{project.statusShort || project.status}</StatusPill>
          </div>
        </div>
      ) : (
        <div className="relative">
          <FallbackVisual project={project} />
          <div className="absolute left-4 top-4">
            <StatusPill tone={project.statusTone}>{project.statusShort || project.status}</StatusPill>
          </div>
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">{project.type}</p>
          <span className="text-xs font-bold text-slate-300 dark:text-slate-600">{project.number}</span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white">{project.title}</h3>
        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{project.summary}</p>

        <dl className="mt-5 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm dark:bg-white/[0.035] sm:grid-cols-2">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">My focus</dt>
            <dd className="mt-1 font-semibold leading-6 text-slate-700 dark:text-slate-200">{project.role}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">Delivery</dt>
            <dd className="mt-1 font-semibold leading-6 text-slate-700 dark:text-slate-200">{project.focus}</dd>
          </div>
        </dl>

        {!compact && <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="soft-chip">{tag}</span>)}</div>}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-600 dark:text-brand-300">
            Read case study <ArrowRight size={16} />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              {project.linkLabel} <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
