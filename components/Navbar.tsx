'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { LINKS } from '@/lib/links'
import { LogoLockup } from '@/components/Logo'

const NAV = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'New Kits', href: '/#customer-care-kits' },
  { label: 'Trades', href: '/#trades' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Tutorial', href: '/#tutorial' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Custom Automation', href: '/custom-automation' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#DCE3EB]">
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)} aria-label="Vertron Solutions home">
          <LogoLockup />
        </Link>

        <div className="hidden xl:flex items-center gap-x-6 2xl:gap-x-8 whitespace-nowrap text-sm font-medium text-[#0B2545]">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#0B7FE0] transition-colors">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-x-2 sm:gap-x-3">
          <a
            href={LINKS.email}
            className="hidden sm:inline-flex px-5 py-2.5 text-sm font-semibold text-[#0B2545] border border-[#C5D0DC] hover:bg-[#0B7FE0] hover:text-white hover:border-[#0B7FE0] transition-colors rounded-3xl"
          >
            Email Us
          </a>
          <a
            href={LINKS.doneForYou}
            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-[#0B7FE0] text-white font-semibold rounded-3xl text-sm hover:bg-[#0968B8] transition-colors whitespace-nowrap"
          >
            Get Setup
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden p-2 rounded-xl border border-[#C5D0DC] text-[#0B2545] hover:bg-[#F4F7FB] transition-colors"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`xl:hidden overflow-hidden bg-white border-t border-[#DCE3EB] transition-[max-height,opacity] duration-300 ease-out ${
          open ? 'max-h-[36rem] opacity-100' : 'max-h-0 opacity-0 border-t-transparent'
        }`}
        aria-hidden={!open}
      >
        <div className="px-5 pb-5 pt-3 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-[#0B2545] border-b border-[#E6ECF2] hover:text-[#0B7FE0] transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={LINKS.email}
            tabIndex={open ? 0 : -1}
            className="sm:hidden mt-3 py-3 text-center font-semibold text-[#0B2545] border border-[#C5D0DC] rounded-3xl"
          >
            Email Us
          </a>
        </div>
      </div>
    </nav>
  )
}
