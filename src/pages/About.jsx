import { ArrowRight, CheckCircle2, Network, SearchCheck, ShieldCheck, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import SectionHeading from '../components/SectionHeading'
import DeliveryLifecycle from '../components/DeliveryLifecycle'
import estherImage from '../assets/esther-dairo.jpg'
import { principles, profile, toolkit } from '../data/content'

export default function About() {
  return (
    <>
      <PageMeta title="About" description="About Dairo Esther Odunayo — Technical Project Manager focused on Agile and cross-functional software delivery." />
      <section className="section-space pt-14 sm:pt-16">
        <div className="site-container grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">About Esther</p>
            <h1 className="page-title mt-4">A little more about  <span className="text-brand-600 dark:text-brand-400">how I think and work.</span></h1>
            <p className="section-copy mt-7 max-w-2xl">I specialise in coordinating the people, processes and decisions required to move digital products from requirements through design, development, QA and release.</p>
            <p className="mt-5 max-w-2xl leading-8 text-slate-600 dark:text-slate-300">My value is not in claiming to be the developer, designer or tester. It is in understanding enough of each function to clarify work, manage dependencies, track progress, surface risks and keep the team aligned around delivery.</p>
            <div className="mt-7 flex flex-wrap gap-2">{['Technical PM', 'Agile/Scrum', 'Requirements', 'Cross-functional Delivery', 'QA Coordination'].map((item) => <span key={item} className="soft-chip">{item}</span>)}</div>
          </Reveal>
          <Reveal delay={90}>
            <div className="surface-card overflow-hidden p-3">
              <img src={estherImage} alt="Dairo Esther Odunayo" className="aspect-[4/4.2] w-full rounded-[22px] object-cover object-[28%_25%]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* <section className="section-space border-y border-brand-100 bg-brand-50/60 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="How I fit into technical delivery" title="Product → UI/UX → Frontend → Backend → QA → Release" description="I coordinate across the handoffs and dependencies between these functions, while keeping stakeholders informed and delivery evidence visible." /></Reveal>
          <div className="mt-9"><DeliveryLifecycle /></div>
        </div>
      </section> */}

      <section className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[.82fr_1.18fr]">
          <Reveal>
            <p className="eyebrow">How I work</p>
            <h2 className="section-title">Clear requirements. Visible risks. <span className="text-brand-600 dark:text-brand-400">Disciplined follow-through.</span></h2>
            <p className="section-copy mt-5">I use meetings, project documentation and Agile ceremonies as delivery-control mechanisms — not as process for process’s sake.</p>
          </Reveal>
          <Reveal delay={70}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [Network, 'Align the system', 'Make ownership, dependencies and expectations visible across functions.'],
                [Target, 'Plan for delivery', 'Translate requirements into scope, milestones, priorities, risks and owners.'],
                [ShieldCheck, 'Protect quality', 'Keep testing, defects, UAT and release readiness connected to requirements.'],
                [SearchCheck, 'Close the loop', 'Turn reviews and meetings into decisions, actions, owners and deadlines.'],
              ].map(([Icon, title, copy], index) => (
                <Reveal key={title} delay={index * 40}>
                  <div className="surface-card h-full p-6">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><Icon size={20} /></div>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="site-container grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card h-full p-7 sm:p-8">
              <p className="eyebrow">Career foundation</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.035em] text-slate-950 dark:text-white">From Plant Biology to evidence-led delivery.</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">My scientific background shaped habits I still use: observe before assuming, ask questions, look for evidence and change direction when the evidence says the plan needs to change. Project Management gave those habits a delivery system.</p>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="surface-card h-full p-7 sm:p-8">
              <p className="eyebrow">Career direction</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-.035em] text-slate-950 dark:text-white">International Technical Project Management.</h2>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">I am focused on opportunities where I can coordinate cross-functional software teams, improve delivery visibility, manage technical dependencies and help products move reliably from requirements to release.</p>
              <p className="mt-4 text-sm font-semibold text-brand-700 dark:text-brand-300">{profile.availability}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space border-y border-brand-100 bg-brand-50/50 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Working principles" title="What matters to me" /></Reveal>
          <div className="mt-9 divide-y divide-slate-200 rounded-[28px] border border-slate-200 bg-white px-6 dark:divide-white/10 dark:border-white/10 dark:bg-navy-850 sm:px-8">
            {principles.map(([title, copy], index) => (
              <Reveal key={title}>
                <div className="grid gap-3 py-6 sm:grid-cols-[230px_1fr] sm:items-center">
                  <div className="font-display text-lg font-bold text-slate-950 dark:text-white"><span className="mr-3 text-brand-500">0{index + 1}</span>{title}</div>
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <Reveal><SectionHeading eyebrow="Tools" title="A practical technical collaboration toolkit" description="The portfolio highlights tools I can explain in the context of delivery, not a wall of logos." /></Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {toolkit.map((group) => (
              <div key={group.group} className="surface-card p-6">
                <h3 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">{group.group}</h3>
                <div className="mt-4 space-y-2">{group.items.map((item) => <div key={item} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-500" />{item}</div>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <div className="site-container">
          <Reveal>
            <div className="rounded-[30px] bg-navy-950 p-8 text-white sm:p-10 lg:flex lg:items-end lg:justify-between lg:gap-10">
              <div><p className="eyebrow text-brand-300">Project evidence</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">See this delivery approach applied to real products.</h2></div>
              <Link to="/projects" className="btn-primary mt-6 lg:mt-0">Explore projects <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
