import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import ProjectEvidence from '../components/ProjectEvidence'
import { projects } from '../data/content'

const sectionMap = [
  ['01', 'Context', 'context'],
  ['02', 'Problem', 'problem'],
  ['03', 'My responsibility', 'responsibility'],
  ['04', 'Team & stakeholders', 'teamAndStakeholders'],
  ['05', 'Discovery & requirements', 'discovery'],
  ['06', 'Planning', 'planning'],
  ['07', 'Agile execution', 'agile'],
  ['08', 'Challenges & trade-offs', 'challenges'],
  ['09', 'Decisions & public detail', 'decisions'],
  ['10', 'Outcome & impact', 'outcome'],
  ['11', 'Lessons learned', 'lessons'],
]

function StatusBadge({ project }) {
  const tone = project.statusTone === 'live'
    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300'
    : project.statusTone === 'paused'
      ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300'
      : 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300'

  return <span className={`inline-flex rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.12em] ${tone}`}>{project.status}</span>
}

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <section className="section-space">
        <div className="site-container">
          <h1 className="page-title">Project not found.</h1>
          <Link to="/projects" className="btn-primary mt-7">Back to projects <ArrowRight size={16} /></Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <PageMeta title={project.title} description={`${project.title} — Technical Project Management case study by Dairo Esther Odunayo.`} />
      <section className="section-space pt-14 sm:pt-16">
        <div className="site-container">
          <Reveal>
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-600 dark:text-slate-400"><ArrowLeft size={16} /> Back to projects</Link>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <p className="eyebrow">Case study {project.number}</p>
              <StatusBadge project={project} />
            </div>
            <h1 className="page-title mt-4 max-w-5xl">{project.title}</h1>
            <p className="section-copy mt-7 max-w-3xl">{project.summary}</p>
            <div className="mt-7 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="soft-chip">{tag}</span>)}</div>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary mt-7">{project.linkLabel} <ArrowUpRight size={16} /></a>
            )}
          </Reveal>

          <Reveal className="mt-10">
            <div className="grid gap-3 rounded-[26px] border border-slate-200 bg-white p-5 text-sm shadow-soft dark:border-white/10 dark:bg-navy-850 sm:grid-cols-3">
              <div><span className="block text-xs font-bold uppercase tracking-[.14em] text-brand-600 dark:text-brand-300">Role / focus</span><span className="mt-2 block leading-6 text-slate-700 dark:text-slate-200">{project.role}</span></div>
              <div><span className="block text-xs font-bold uppercase tracking-[.14em] text-brand-600 dark:text-brand-300">Team</span><span className="mt-2 block leading-6 text-slate-700 dark:text-slate-200">{project.team}</span></div>
              <div><span className="block text-xs font-bold uppercase tracking-[.14em] text-brand-600 dark:text-brand-300">Delivery focus</span><span className="mt-2 block leading-6 text-slate-700 dark:text-slate-200">{project.focus}</span></div>
            </div>
          </Reveal>

          {project.image && (
            <Reveal className="mt-8">
              <div className="surface-card overflow-hidden p-3">
                <img src={project.image} alt={`${project.title} project screenshot`} className="max-h-[720px] w-full rounded-[22px] object-cover object-top" />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container grid gap-10 lg:grid-cols-[270px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-[24px] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-navy-850">
              <p className="eyebrow">Case-study structure</p>
              <div className="mt-5 space-y-3 text-sm text-slate-500 dark:text-slate-400">
                {sectionMap.map(([number, title]) => <div key={number}><span className="mr-2 text-brand-500">{number}</span>{title}</div>)}
              </div>
            </div>
          </aside>
          <div className="space-y-5">
            {sectionMap.map(([number, title, key], index) => (
              <Reveal key={number} delay={Math.min(index * 25, 150)}>
                <article className="surface-card p-7 sm:p-8">
                  <div className="flex gap-5">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-extrabold text-white">{number}</div>
                    <div>
                      <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white">{title}</h2>
                      <p className="mt-3 leading-8 text-slate-600 dark:text-slate-300">{project[key]}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal>
              <article className="surface-card p-7 sm:p-8">
                <ProjectEvidence project={project} />
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container">
          <Reveal>
            <div className="rounded-[30px] bg-navy-950 p-8 text-white sm:p-10 lg:flex lg:items-center lg:justify-between">
              <div><p className="eyebrow text-brand-300">More project evidence</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-.035em]">Explore the full delivery portfolio.</h2></div>
              <Link to="/projects" className="btn-primary mt-6 lg:mt-0">All projects <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
