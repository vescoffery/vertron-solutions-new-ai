'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Mail } from 'lucide-react'
import LeadForm from '@/components/LeadForm'
import Footer from '@/components/Footer'
import { LogoLockup } from '@/components/Logo'
import { LINKS, EMAIL_ADDRESS } from '@/lib/links'

export default function CustomAutomationPage() {
  const scrollTo = (id: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white text-[#0B2545] overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#DCE3EB]">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="Vertron Solutions home">
            <LogoLockup />
          </Link>

          <div className="hidden md:flex items-center gap-x-10 text-sm font-medium">
            <button onClick={() => scrollTo('capabilities')} className="hover:text-[#0B7FE0] transition-colors">Capabilities</button>
            <button onClick={() => scrollTo('process')} className="hover:text-[#0B7FE0] transition-colors">Process</button>
            <button onClick={() => scrollTo('why')} className="hover:text-[#0B7FE0] transition-colors">Why Vertron</button>
            <Link href="/" className="hover:text-[#0B7FE0] transition-colors">For Contractors</Link>
          </div>

          <div className="flex items-center gap-x-3">
            <Link href="/" className="md:hidden text-sm font-medium hover:text-[#0B7FE0]">For Contractors</Link>
            <a href={LINKS.email} className="px-5 sm:px-7 py-2.5 sm:py-3.5 bg-[#0B7FE0] text-white font-semibold rounded-3xl text-sm hover:bg-[#0968B8] transition-all whitespace-nowrap">
              Email Us
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-5xl">
          <div className="inline-flex items-center px-5 py-1.5 rounded-3xl border border-[#DCE3EB] mb-8 text-sm">
            <div className="flex items-center gap-x-2">
              <div className="w-1.5 h-1.5 bg-[#0B7FE0] rounded-full animate-pulse" />
              <span className="font-medium tracking-[1.5px] text-xs">CUSTOM AUTOMATION &amp; AI SYSTEMS</span>
            </div>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-[86px] leading-[0.95] tracking-[-2px] md:tracking-[-4.8px]">
            Build your<br />
            <span className="bg-gradient-to-r from-[#0B7FE0] to-[#3AA0F0] bg-clip-text text-transparent">AI workforce.</span>
          </h1>

          <p className="mt-6 max-w-md text-xl sm:text-2xl text-[#3B4A60] tracking-tight">
            We design and operate autonomous agent systems that run your business operations with precision.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href={LINKS.email} className="px-8 sm:px-10 py-4 sm:py-5 bg-[#0B7FE0] text-white font-semibold rounded-3xl text-lg sm:text-xl hover:bg-[#0968B8] transition-all flex items-center justify-center gap-x-3 group">
              Discuss a Custom Project <ArrowRight className="group-hover:translate-x-1 transition" />
            </a>
            <button onClick={() => scrollTo('capabilities')} className="px-8 sm:px-10 py-4 sm:py-5 border border-[#B9C5D3] hover:bg-[#F4F7FB] font-semibold rounded-3xl text-lg sm:text-xl transition-all">
              See What We Build
            </button>
          </div>

          <p className="mt-8 text-[#56657A]">
            Looking for missed-call text-back for a home service business?{' '}
            <Link href="/" className="text-[#0B7FE0] hover:underline">See our contractor services</Link>.
          </p>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="border-y border-[#DCE3EB] py-8">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 text-[#5F6E82] text-sm font-medium tracking-[2px] flex flex-wrap justify-center md:justify-between gap-x-12 gap-y-6">
          <div>HERMES GATEWAY</div>
          <div>N8N ENTERPRISE</div>
          <div>CUSTOM AGENT FLEETS</div>
          <div>TELEGRAM ORCHESTRATION</div>
        </div>
      </div>

      {/* Problem */}
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-16">
        <div className="max-w-2xl">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">THE REALITY</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3">Most AI implementations are expensive theater.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {[
            { title: "Fragile single agents", desc: "Break the moment real complexity appears." },
            { title: "Disconnected tools", desc: "No coordination between systems or agents." },
            { title: "Constant maintenance", desc: "Requires ongoing human oversight." }
          ].map((item, i) => (
            <div key={i} className="border border-[#DCE3EB] p-8 rounded-3xl">
              <div className="text-[#C2410C] mb-4 text-3xl">✕</div>
              <div className="font-semibold text-xl">{item.title}</div>
              <div className="text-[#4A5A70] mt-3">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      <div id="capabilities" className="scroll-mt-20 max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-[#DCE3EB] bg-[#F4F7FB]">
        <div className="mb-12">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">CAPABILITIES</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-2">What we deliver</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: "🤖", title: "Autonomous Agent Fleets", desc: "Multi-agent systems that plan, execute, and coordinate complex operations." },
            { icon: "🛠️", title: "Hermes Gateway Infrastructure", desc: "Production-grade orchestration for running and scaling AI agents." },
            { icon: "🔗", title: "Enterprise n8n Automation", desc: "Robust workflow systems connecting your tools, data, and agents." }
          ].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="border border-[#DCE3EB] bg-white p-7 sm:p-9 rounded-3xl">
              <div className="text-4xl mb-6">{item.icon}</div>
              <div className="font-semibold text-2xl sm:text-3xl tracking-tight">{item.title}</div>
              <div className="mt-5 text-[#3B4A60] leading-relaxed">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div id="process" className="scroll-mt-20 max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[#DCE3EB]">
        <div className="max-w-xl mb-12 sm:mb-16">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">THE VERTRON PROCESS</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3">From concept to production in weeks.</h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { num: "01", title: "Discovery & Architecture", desc: "Deep operational analysis and AI workforce design." },
            { num: "02", title: "Agent Design & Testing", desc: "Specialized agents built and validated against real workflows." },
            { num: "03", title: "Production Deployment", desc: "Hermes Gateway infrastructure with monitoring and reliability." },
            { num: "04", title: "Continuous Evolution", desc: "Ongoing optimization and capability expansion." }
          ].map((step, i) => (
            <div key={i}>
              <div className="font-mono text-5xl sm:text-6xl font-bold text-[#0B2545]/15">{step.num}</div>
              <div className="font-semibold text-2xl mt-6 tracking-tight">{step.title}</div>
              <div className="text-[#4A5A70] mt-3">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Vertron */}
      <div id="why" className="scroll-mt-20 max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[#DCE3EB] bg-[#F4F7FB]">
        <div className="grid md:grid-cols-12 gap-x-16 items-center">
          <div className="md:col-span-7">
            <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">THE VERTRON DIFFERENCE</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3 leading-none">We don’t sell AI.<br />We build systems that work.</h2>
          </div>
          <div className="md:col-span-5 mt-12 md:mt-0 space-y-8">
            {["Production infrastructure, not demos", "True multi-agent coordination", "Full ownership & transparency"].map((item, i) => (
              <div key={i} className="flex gap-5">
                <Check className="text-[#0B7FE0] mt-1 shrink-0" />
                <div className="font-semibold text-xl">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div id="contact" className="scroll-mt-20 max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[#DCE3EB]">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter">Ready to deploy your AI workforce?</h2>
            <p className="mt-6 text-xl sm:text-2xl text-[#3B4A60]">Let’s design a system that gives you a genuine operational advantage.</p>
          </div>

          <LeadForm />

          <p className="mt-8 text-center text-[#4A5A70] flex flex-wrap items-center justify-center gap-2">
            <Mail size={18} className="text-[#0B7FE0]" /> Prefer email?{' '}
            <a href={LINKS.email} className="text-[#0B7FE0] hover:underline break-all">{EMAIL_ADDRESS}</a>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}
