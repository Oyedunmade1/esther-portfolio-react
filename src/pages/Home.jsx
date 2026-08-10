import { ArrowRight, ArrowUpRight, CheckCircle2, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import PageMeta from '../components/PageMeta'
import ProjectCard from '../components/ProjectCard'
import DeliveryLifecycle from '../components/DeliveryLifecycle'
import estherImage from '../assets/esther-dairo.jpg'
import {
  capabilities,
  featuredProjects,
  insightIdeas,
  metrics,
  profile,
  toolkit,
} from '../data/content'

export default function Home() {
  return (
    <>
      <PageMeta description="Portfolio of Dairo Esther Odunayo — Technical Project Manager focused on Agile delivery and cross-functional software coordination." />

      <section className="relative overflow-hidden bg-hero-glow pt-8 sm:pt-12 lg:pt-14">
        <div className="site-container">
          <div className="surface-card relative isolate min-h-[660px] overflow-hidden lg:min-h-[680px]">
            <img
              src={estherImage}
              alt="Dairo Esther Odunayo"
              className="absolute inset-0 h-[360px] w-full object-cover object-[35%_25%] sm:h-[430px] lg:h-full lg:w-full lg:object-cover lg:object-center"
            />
            <div className="absolute inset-x-0 top-[250px] h-[230px] bg-gradient-to-b from-transparent via-white/90 to-white dark:via-navy-950/92 dark:to-navy-950 sm:top-[320px] lg:inset-0 lg:h-full lg:bg-gradient-to-r lg:from-transparent lg:from-[24%] lg:via-white/84 lg:via-[52%] lg:to-white lg:to-[73%] dark:lg:via-navy-950/88 dark:lg:to-navy-950" />

            <div className="relative z-10 flex min-h-[660px] items-end px-6 pb-8 pt-[330px] sm:min-h-[680px] sm:px-9 sm:pb-10 sm:pt-[405px] lg:items-center lg:justify-end lg:px-14 lg:py-14">
              <Reveal className="w-full lg:max-w-[56%]">
                <p className="eyebrow">Technical Project Manager</p>
                <h1 className="display-title mt-4">
                  Dairo Esther <span className="text-brand-600 dark:text-brand-400">Odunayo.</span>
                </h1>
                <p className="mt-5 max-w-2xl text-lg font-semibold leading-7 text-slate-700 dark:text-slate-200 sm:text-xl">
                  Agile Delivery · Cross-Functional Software Delivery
                </p>
                <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                  {profile.headline}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
                  {profile.intro}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/projects" className="btn-primary">
                    View core projects <ArrowRight size={17} />
                  </Link>
                  <Link to="/experience" className="btn-secondary">
                    See delivery experience
                  </Link>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
                  <span>{profile.currentRole}</span>
                  <a className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:text-brand-600 dark:text-brand-300" href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <ArrowUpRight size={14} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal className="relative z-20 -mt-2 pb-4 lg:-mt-10">
            <div className="grid gap-3 rounded-[24px] border border-slate-200 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-navy-850 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl px-5 py-5 lg:py-6">
                  <div className="font-display text-3xl font-extrabold tracking-[-0.04em] text-slate-950 dark:text-white">{metric.value}</div>
                  <div className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{metric.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              eyebrow="Selected projects"
              title={<>Real products. Clear delivery <span className="text-brand-600 dark:text-brand-400">responsibility.</span></>}
              description="These projects show the software environments I have coordinated, the delivery functions involved, the work I owned and the public evidence available to recruiters."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 55}>
                <ProjectCard project={project} compact />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Link to="/projects" className="btn-secondary">View all project evidence <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section-space border-y border-brand-100 bg-brand-50/60 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              eyebrow="Technical delivery"
              title={<>I coordinate the <span className="text-brand-600 dark:text-brand-400">software delivery lifecycle.</span></>}
              description="My role is not to claim every specialist function. It is to understand how those functions connect, surface dependencies early and keep the people responsible for each stage aligned."
            />
          </Reveal>
          <div className="mt-10">
            <DeliveryLifecycle />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal>
            <SectionHeading eyebrow="Capabilities" title="What I bring to technical delivery" description="Project control, Agile rhythm, requirement clarity, cross-functional coordination and quality visibility all work together." />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <Reveal key={item.number} delay={index * 45}>
                <article className="surface-card h-full p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-pink dark:hover:border-brand-400/30">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-sm font-extrabold text-brand-600 dark:text-brand-400">{item.number}</span>
                    <Sparkles className="text-brand-300 dark:text-brand-500" size={18} />
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="site-container grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><Layers3 size={20} /></div>
                <p className="eyebrow">Documentation & delivery control</p>
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-.035em] text-slate-950 dark:text-white">Meetings should create decisions, owners and deadlines.</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">I use PRDs, project plans, meeting notes, action trackers, risk registers, decision logs, sprint reports, status reports, roadmaps and test documentation to turn conversations into controlled delivery.</p>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="surface-card h-full p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><ShieldCheck size={20} /></div>
                <p className="eyebrow">Quality & release coordination</p>
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-.035em] text-slate-950 dark:text-white">Quality is part of delivery, not a final checkpoint.</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">I work with test cases, functional testing, defect documentation, bug reporting, test summaries, requirements-based testing and UAT coordination to keep release readiness visible.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space border-y border-brand-100 bg-brand-50/50 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="site-container">
          <Reveal>
            <SectionHeading eyebrow="Tools & collaboration" title="The tools support the work. The delivery system matters more." description="A practical toolkit across planning, communication, product/design collaboration, engineering workflows, QA and meeting intelligence." />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {toolkit.map((group, index) => (
              <Reveal key={group.group} delay={index * 40}>
                <div className="surface-card h-full p-6">
                  <h3 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">{group.group}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="soft-chip">{item}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="surface-card relative overflow-hidden p-7 sm:p-9">
              <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-brand-100 blur-3xl dark:bg-brand-500/10" />
              <p className="eyebrow">How I work</p>
              <p className="relative mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-slate-950 dark:text-white sm:text-4xl">
                “Bring structure to complexity, keep communication clear and make delivery evidence visible.”
              </p>
              <div className="relative mt-7 space-y-3">
                {['Requirements become actionable work.', 'Dependencies get owners.', 'Risks are tracked before they become blockers.', 'Reviews produce decisions and follow-up.'].map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><CheckCircle2 className="mt-0.5 shrink-0 text-brand-500" size={17} />{item}</div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <SectionHeading
              eyebrow="About me"
              title={<>A project manager who is comfortable <span className="text-brand-600 dark:text-brand-400">inside technical delivery.</span></>}
              description="I work across people, process and technology — asking the right questions, clarifying ownership, tracking progress and helping specialist teams move together without pretending to be the specialist in every function."
            />
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">My background in Plant Biology also shaped how I approach evidence, observation and learning. Today, that discipline supports a practical, product-aware approach to software project delivery.</p>
            <Link to="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-600 dark:text-brand-300">More about my approach <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Technical PM notes" title="How I think about software delivery" description="Short practical reflections on requirements, dependencies, Agile visibility, risk and delivery decisions." /></Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {insightIdeas.slice(0, 4).map((item, index) => (
              <Reveal key={item.number} delay={index * 45}>
                <article className="surface-card h-full p-7">
                  <p className="eyebrow">Note {item.number}</p>
                  <h3 className="mt-4 font-display text-xl font-extrabold tracking-[-.025em] text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-7"><Link to="/insights" className="btn-secondary">Read all Technical PM notes <ArrowRight size={16} /></Link></Reveal>
        </div>
      </section>
    </>
  )
}
