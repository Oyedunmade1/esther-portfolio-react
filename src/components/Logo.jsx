import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-baseline text-xl font-black tracking-[-0.05em] text-slate-950 dark:text-white" aria-label="Esther Dairo home">
      E<span className="text-brand-600 dark:text-brand-400">D.</span>
    </Link>
  )
}
