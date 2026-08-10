import { ArrowRight, BriefcaseBusiness, Check, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import SectionHeading from '../components/SectionHeading'
import DeliveryLifecycle from '../components/DeliveryLifecycle'
import { experience, toolkit } from '../data/content'

export default function Experience() {
  return (
    <>
      <PageMeta title="Experience" description="Technical project management experience, delivery environment and software coordination approach of Dairo Esther Odunayo." />
      <section className="section-space pt-14 sm:pt-16">
        <div className="site-container">
          <Reveal>
            <p className="eyebrow">Experience</p>
            <h1 className="page-title mt-4 max-w-5xl">More than a CV: the <span className="text-brand-600 dark:text-brand-400">delivery environment behind the role.</span></h1>
            <p className="section-copy mt-7 max-w-3xl">I work in digital product environments where Product, UI/UX, Engineering, QA and business stakeholders have to move as one delivery system.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container">
          {experience.map((item) => (
            <Reveal key={item.role}>
              <article className="surface-card overflow-hidden">
                <div className="border-b border-slate-200 bg-slate-50/70 p-7 dark:border-white/10 dark:bg-white/[0.025] sm:p-8">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><BriefcaseBusiness size={18} /></div>
                        <p className="eyebrow">Current role</p>
                      </div>
                      <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-.035em] text-slate-950 dark:text-white">{item.role}</h2>
                      <p className="mt-1 font-semibold text-brand-600 dark:text-brand-300">{item.company}</p>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">{item.period}</span>
                  </div>
                  <p className="mt-6 max-w-4xl leading-8 text-slate-600 dark:text-slate-300">{item.summary}</p>
                </div>

                <div className="grid gap-8 p-7 sm:p-8 lg:grid-cols-[.8fr_1.2fr]">
                  <div className="space-y-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Environment</p>
                      <p className="mt-2 font-semibold leading-7 text-slate-800 dark:text-slate-100">{item.environment}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Methodology</p>
                      <p className="mt-2 font-semibold text-slate-800 dark:text-slate-100">{item.methodology}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Functions coordinated</p>
                      <div className="mt-3 flex flex-wrap gap-2">{item.functions.map((fn) => <span key={fn} className="soft-chip">{fn}</span>)}</div>
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow">What I coordinate</p>
                    <div className="mt-5 grid gap-3">
                      {item.responsibilities.map((bullet) => (
                        <div key={bullet} className="flex gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/[0.035]">
                          <Check size={17} className="mt-1 shrink-0 text-brand-600 dark:text-brand-400" />
                          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{bullet}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 p-7 dark:border-white/10 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Project evidence connected to this role</p>
                  <div className="mt-3 flex flex-wrap gap-2">{item.evidence.map((project) => <span key={project} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">{project}</span>)}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-space border-y border-brand-100 bg-brand-50/60 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="site-container">
          <Reveal>
            <SectionHeading eyebrow="Technical coordination" title="I understand how specialist functions connect." description="That understanding helps me ask better questions, identify dependencies, track blockers and coordinate delivery without pretending to be the engineer, designer or tester doing the specialist work." />
          </Reveal>
          <div className="mt-9"><DeliveryLifecycle /></div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal>
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><Layers3 size={20} /></div>
              <SectionHeading eyebrow="Working toolkit" title="Tools across the delivery system" description="I keep this list practical: only tools and artefacts that support planning, collaboration, requirements, engineering workflows, testing and delivery control." />
            </div>
          </Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {toolkit.map((group, index) => (
              <Reveal key={group.group} delay={index * 40}>
                <div className="surface-card h-full p-6">
                  <h3 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">{group.group}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="soft-chip">{item}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8"><Link className="btn-primary" to="/projects">See project evidence <ArrowRight size={16} /></Link></Reveal>
        </div>
      </section>
    </>
  )
}
