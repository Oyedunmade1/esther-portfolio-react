import { CheckCircle2, ExternalLink } from 'lucide-react'

export default function ProjectEvidence({ project }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <p className="eyebrow">Project evidence</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {project.evidence.map((item) => (
            <div key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.035]">
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" />
              <span className="text-sm leading-6 text-slate-600 dark:text-slate-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-secondary shrink-0">
          {project.linkLabel} <ExternalLink size={15} />
        </a>
      )}
    </div>
  )
}
