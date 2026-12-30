import Link from 'next/link'
import { LogoFull } from '@/components/Logo'
import SocialLinks from '@/components/SocialLinks'
import { EMAIL_ADDRESS, LINKS, SERVICE_AREA, TRADES, tradeUrl } from '@/lib/links'

export default function Footer() {
  return (
    <footer className="border-t border-[#DCE3EB] bg-[#F4F7FB] text-[#0B2545]">
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Vertron Solutions home" className="inline-block">
            <LogoFull className="w-40 sm:w-44 h-auto" />
          </Link>
          <p className="mt-5 text-[#4A5A70] leading-relaxed max-w-sm">
            Missed-call text-back and lead follow-up automation for home service contractors, built with n8n and Twilio.
          </p>
          <p className="mt-4 text-[#4A5A70]">Serving {SERVICE_AREA.join(', ')}.</p>
          <SocialLinks className="mt-6" />
        </div>

        <div className="lg:col-span-3">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">SERVICES</div>
          <ul className="mt-4 space-y-3 text-[#3B4A60]">
            <li><a href={LINKS.doneForYou} className="hover:text-[#0B7FE0] transition-colors">Done-For-You Setup</a></li>
            <li><a href={LINKS.carePlan} className="hover:text-[#0B7FE0] transition-colors">Automation Care Plan</a></li>
            <li><a href={LINKS.diyKit} className="hover:text-[#0B7FE0] transition-colors">Missed-Call Text-Back Kit</a></li>
            <li><Link href="/#customer-care-kits" className="hover:text-[#0B7FE0] transition-colors">Customer Care Kits</Link></li>
            <li><a href={LINKS.allProducts} className="hover:text-[#0B7FE0] transition-colors">All products</a></li>
            <li><Link href="/custom-automation" className="hover:text-[#0B7FE0] transition-colors">Custom Automation</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">TRADES</div>
          <ul className="mt-4 space-y-3 text-[#3B4A60]">
            {TRADES.map((t) => (
              <li key={t.slug}><a href={tradeUrl(t.slug)} className="hover:text-[#0B7FE0] transition-colors">{t.name}</a></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">CONTACT</div>
          <ul className="mt-4 space-y-3 text-[#3B4A60]">
            <li><a href={LINKS.email} className="hover:text-[#0B7FE0] transition-colors break-all">{EMAIL_ADDRESS}</a></li>
            <li><a href={LINKS.tutorial} className="hover:text-[#0B7FE0] transition-colors">Setup tutorial on YouTube</a></li>
            <li><a href={LINKS.doneForYouPage} className="hover:text-[#0B7FE0] transition-colors">How Done-For-You works</a></li>
            <li><Link href="/intake" className="text-sm hover:text-[#0B7FE0] transition-colors">Already ordered setup? Fill out your intake form</Link></li>
            <li><a href={LINKS.shopify} className="hover:text-[#0B7FE0] transition-colors">Shop on Shopify</a></li>
            <li><a href={LINKS.gumroad} className="hover:text-[#0B7FE0] transition-colors">Shop on Gumroad</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#DCE3EB]">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-6 text-sm text-[#5F6E82] flex flex-col sm:flex-row gap-2 sm:justify-between">
          <span>© {new Date().getFullYear()} Vertron Solutions LLC</span>
          <span>Charlotte · Rock Hill · York · Clover</span>
        </div>
      </div>
    </footer>
  )
}
