import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'

export default function NotFound() {
  return (
    <section className="section-space min-h-[68vh] grid place-items-center">
      <PageMeta title="Page not found" />
      <div className="site-container text-center">
        <p className="eyebrow">404</p>
        <h1 className="page-title mt-4">This page isn’t here.</h1>
        <p className="section-copy mx-auto mt-6 max-w-xl">The link may be outdated, or the page may still be part of the portfolio build.</p>
        <Link to="/" className="btn-primary mt-7"><ArrowLeft size={16} /> Back home</Link>
      </div>
    </section>
  )
}
