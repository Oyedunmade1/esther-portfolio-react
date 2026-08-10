import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'

export default function Thanks() {
  return (
    <section className="section-space min-h-[68vh] grid place-items-center">
      <PageMeta title="Thank you" />
      <Reveal className="site-container text-center">
        <p className="eyebrow">Message received</p>
        <h1 className="page-title mt-4">Thank you.</h1>
        <p className="section-copy mx-auto mt-6 max-w-xl">Your message has been submitted. Esther can follow up using the details you provided.</p>
        <Link to="/" className="btn-primary mt-7"><ArrowLeft size={16} /> Back home</Link>
      </Reveal>
    </section>
  )
}
