import { GitBranch, Lightbulb, ListChecks, ShieldAlert } from 'lucide-react'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import { insightIdeas } from '../data/content'

const icons = [GitBranch, ListChecks, Lightbulb, ShieldAlert]

export default function Insights() {
  return (
    <>
      <PageMeta title="Insights" description="Technical project management notes on software delivery, requirements, dependencies, Agile ceremonies and risk management." />
      <section className="section-space pt-14 sm:pt-16">
        <div className="site-container">
          <Reveal>
            <p className="eyebrow">Technical PM notes</p>
            <h1 className="page-title mt-4 max-w-5xl">How I think about <span className="text-brand-600 dark:text-brand-400">software delivery.</span></h1>
            <p className="section-copy mt-7 max-w-3xl">Short practical notes on the things that make technical project delivery work: requirements, dependencies, risk, Agile visibility, cross-functional coordination and honest project closure.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container grid gap-4 md:grid-cols-2">
          {insightIdeas.map((item, index) => {
            const Icon = icons[index % icons.length]
            return (
              <Reveal key={item.number} delay={(index % 4) * 45}>
                <article className="surface-card h-full p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 dark:hover:border-brand-400/30">
                  <div className="flex items-start justify-between gap-5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><Icon size={20} /></div>
                    <span className="text-xs font-bold text-slate-300 dark:text-slate-600">{item.number}</span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white">{item.title}</h2>
                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{item.summary}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
