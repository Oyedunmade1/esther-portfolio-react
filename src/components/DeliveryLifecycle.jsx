import { ArrowRight } from 'lucide-react'
import { deliveryLifecycle } from '../data/content'
import Reveal from './Reveal'

export default function DeliveryLifecycle({ compact = false }) {
  return (
    <div className={`grid gap-3 ${compact ? 'md:grid-cols-3 lg:grid-cols-6' : 'md:grid-cols-2 lg:grid-cols-6'}`}>
      {deliveryLifecycle.map((item, index) => (
        <Reveal key={item.step} delay={index * 40}>
          <div className="relative h-full rounded-[22px] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.035]">
            {index < deliveryLifecycle.length - 1 && (
              <ArrowRight className="absolute -right-[18px] top-1/2 z-10 hidden -translate-y-1/2 text-brand-300 lg:block dark:text-brand-500" size={19} />
            )}
            <span className="text-[10px] font-extrabold uppercase tracking-[.16em] text-brand-600 dark:text-brand-400">{item.step}</span>
            <h3 className="mt-3 font-display text-lg font-extrabold text-slate-950 dark:text-white">{item.title}</h3>
            {!compact && <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">{item.copy}</p>}
          </div>
        </Reveal>
      ))}
    </div>
  )
}
