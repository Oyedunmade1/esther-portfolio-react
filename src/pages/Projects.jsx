import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import DeliveryLifecycle from '../components/DeliveryLifecycle'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <>
      <PageMeta title="Projects" description="Technical project management case studies and live digital products coordinated by Dairo Esther Odunayo." />
      <section className="section-space pt-14 sm:pt-16">
        <div className="site-container">
          <Reveal>
            <p className="eyebrow">Core project evidence</p>
            <h1 className="page-title mt-4 max-w-5xl">Real digital products and the <span className="text-brand-600 dark:text-brand-400">delivery work behind them.</span></h1>
            <p className="section-copy mt-7 max-w-3xl">Each case study focuses on what I coordinated: requirements, team interfaces, delivery planning, Agile execution, dependencies, quality, release readiness and verified public outcomes where available.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 4) * 45}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-space border-y border-brand-100 bg-brand-50/60 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              eyebrow="How to read the case studies"
              title="Product → Design → Engineering → QA → Release"
              description="The portfolio shows how I understand and coordinate the connections between technical functions. It does not present me as the person writing every line of code or executing every specialist task."
            />
          </Reveal>
          <div className="mt-9"><DeliveryLifecycle compact /></div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal>
            <div className="rounded-[30px] bg-navy-950 p-8 text-white sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div>
                <p className="eyebrow text-brand-300">Evidence standard</p>
                <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-[-.035em] sm:text-4xl">No invented metrics. No vague “managed the project” statements.</h2>
                <p className="mt-4 max-w-3xl leading-7 text-slate-300">Where numbers or internal artefacts are not safe to publish, the portfolio uses accurate status labels and “available upon request” evidence rather than creating impressive-looking claims that cannot be defended in an interview.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
