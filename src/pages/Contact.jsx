import { ArrowUpRight, FileText, Linkedin, Mail } from 'lucide-react'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import { profile } from '../data/content'

export default function Contact() {
  return (
    <>
      <PageMeta title="Contact" description="Contact Dairo Esther Odunayo about Technical Project Management and Agile software delivery opportunities." />
      <section className="section-space pt-14 sm:pt-16">
        <div className="site-container grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-start">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="page-title mt-4">Open to international and remote <span className="text-brand-600 dark:text-brand-400">Technical PM opportunities.</span></h1>
            <p className="section-copy mt-7">If you are hiring for technical project delivery, Agile coordination or cross-functional software delivery, I would be happy to discuss the role and the project evidence in this portfolio.</p>
            <p className="mt-5 font-semibold leading-7 text-slate-700 dark:text-slate-200">{profile.availability}</p>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid gap-4">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="surface-card group flex items-center justify-between p-6 transition hover:-translate-y-1 hover:border-brand-200 dark:hover:border-brand-400/30">
                <span className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><Linkedin size={20} /></span><span><span className="block text-xs uppercase tracking-[.14em] text-slate-400">LinkedIn</span><span className="mt-1 block font-bold text-slate-900 dark:text-white">Connect with Esther</span></span></span>
                <ArrowUpRight size={18} className="text-slate-400 transition group-hover:text-brand-500" />
              </a>

              {profile.email && (
                <a href={`mailto:${profile.email}`} className="surface-card group flex items-center justify-between p-6 transition hover:-translate-y-1 hover:border-brand-200 dark:hover:border-brand-400/30">
                  <span className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><Mail size={20} /></span><span><span className="block text-xs uppercase tracking-[.14em] text-slate-400">Email</span><span className="mt-1 block font-bold text-slate-900 dark:text-white">{profile.email}</span></span></span>
                  <ArrowUpRight size={18} className="text-slate-400 transition group-hover:text-brand-500" />
                </a>
              )}

              {profile.cvUrl && (
                <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="surface-card group flex items-center justify-between p-6 transition hover:-translate-y-1 hover:border-brand-200 dark:hover:border-brand-400/30">
                  <span className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-300"><FileText size={20} /></span><span><span className="block text-xs uppercase tracking-[.14em] text-slate-400">CV</span><span className="mt-1 block font-bold text-slate-900 dark:text-white">View résumé</span></span></span>
                  <ArrowUpRight size={18} className="text-slate-400 transition group-hover:text-brand-500" />
                </a>
              )}

              <div className="surface-card p-6">
                <p className="eyebrow">Send a message</p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const form = e.target
                    const name = form.name.value
                    const fromEmail = form.email.value
                    const message = form.message.value
                    const to = profile.email || 'dairoodunayof@gmail.com'
                    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
                    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${fromEmail}>`)
                    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
                  }}
                  className="mt-4 grid gap-3"
                >
                  <label className="sr-only">Name</label>
                  <input name="name" type="text" placeholder="Your name" required className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 dark:bg-navy-800 dark:border-white/10 dark:text-white" />
                  <label className="sr-only">Email</label>
                  <input name="email" type="email" placeholder="dairoodunayof@gmail.com" required className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 dark:bg-navy-800 dark:border-white/10 dark:text-white" />
                  <label className="sr-only">Message</label>
                  <textarea name="message" rows="5" placeholder="How can I help?" required className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 dark:bg-navy-800 dark:border-white/10 dark:text-white" />
                  <div className="mt-2 flex items-center justify-end">
                    <button type="submit" className="btn-primary">Send message</button>
                  </div>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
