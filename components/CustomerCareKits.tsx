import { ArrowRight, CalendarCheck, Leaf, Star } from 'lucide-react'
import Reveal from '@/components/Reveal'
import SectionHeader from '@/components/SectionHeader'
import { SHOP } from '@/lib/links'

// Titles, prices and descriptions from the live Shopify store.
const KITS = [
  {
    icon: Star,
    title: 'Google Review Request Kit for Home Service Pros (n8n + Twilio + Google Sheets)',
    headline: 'Turn finished jobs into Google reviews, automatically.',
    desc: 'When you mark a job Completed in your Google Sheet, this kit texts that customer your Google review link a few hours later, sends one polite reminder a few days later if you want, and logs every text. No review gating.',
    price: '$49',
    href: `${SHOP}/products/google-review-request-kit-for-home-service-pros-n8n-twilio-google-sheets`,
  },
  {
    icon: Leaf,
    title: 'Seasonal Maintenance Reminder Kit for Home Service Pros (n8n + Twilio + Google Sheets)',
    headline: 'Keep maintenance customers coming back every season.',
    desc: 'Once a day, this kit checks your Maintenance Plans sheet and texts customers whose next service is coming due. It sends one reminder, plus one follow-up if they haven’t booked, and alerts you when a customer replies BOOK.',
    price: '$49',
    href: `${SHOP}/products/seasonal-maintenance-reminder-kit-for-home-service-pros-n8n-twilio-google-sheets`,
  },
  {
    icon: CalendarCheck,
    title: 'Appointment Reminder Kit for Home Service Pros (n8n + Twilio + Google Sheets)',
    headline: 'Cut down on no-shows and wasted trips.',
    desc: 'Every 15 minutes, this kit checks your Appointments sheet and texts customers a reminder about 24 hours before their appointment and again about 2 hours before. Customers reply C to confirm or R to reschedule, and you’re alerted when someone wants to reschedule.',
    price: '$49',
    href: `${SHOP}/products/appointment-reminder-kit-for-home-service-pros-n8n-twilio-google-sheets`,
  },
]

export default function CustomerCareKits() {
  return (
    <section id="customer-care-kits" className="scroll-mt-20 border-t border-[#DCE3EB]">
      <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <SectionHeader label="NEW DIY KITS" title="Take care of customers after the first job." />
          <p className="mt-6 max-w-2xl text-lg text-[#3B4A60]">
            Downloadable n8n kits for Google reviews, maintenance reminders and appointment reminders. Built for HVAC,
            plumbing, electrical, roofing, general contractors, and landscaping/lawn care.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12 items-stretch">
            {KITS.map((kit) => {
              const Icon = kit.icon
              return (
                <article
                  key={kit.href}
                  className="border border-[#DCE3EB] bg-white p-7 sm:p-8 rounded-3xl flex flex-col hover:border-[#0B7FE0]/60 hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-[#F4F7FB] border border-[#DCE3EB] flex items-center justify-center">
                      <Icon size={22} className="text-[#0B7FE0]" aria-hidden="true" />
                    </span>
                    <span className="font-display text-4xl">{kit.price}</span>
                  </div>
                  <h3 className="mt-6 font-semibold text-xl sm:text-2xl tracking-tight leading-snug">{kit.title}</h3>
                  <p className="mt-4 font-medium text-[#0B2545]">{kit.headline}</p>
                  <p className="mt-2 text-[#3B4A60] leading-relaxed flex-1">{kit.desc}</p>
                  <a
                    href={kit.href}
                    aria-label={`Get ${kit.title} for ${kit.price}`}
                    className="mt-8 px-6 py-4 border border-[#B9C5D3] font-semibold rounded-3xl text-center hover:bg-[#0B7FE0] hover:text-white hover:border-[#0B7FE0] transition-all"
                  >
                    Get the Kit
                  </a>
                </article>
              )
            })}
          </div>

          <div className="mt-6 border border-[#0B7FE0]/50 bg-white p-7 sm:p-9 rounded-3xl grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h3 className="font-semibold text-2xl sm:text-3xl tracking-tight">
                Customer Care Automation Bundle: Review Requests, Maintenance Reminders &amp; Appointment Reminders (n8n + Twilio)
              </h3>
              <p className="mt-4 text-lg text-[#3B4A60] leading-relaxed max-w-3xl">
                Three customer-care automations in one download, for about a third less than buying them separately.
                Includes a shared Inbound Reply Router workflow so all kits, and the Missed-Call Text-Back Kit if you use
                it, can share one Twilio number.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-stretch justify-between gap-5">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-display text-5xl">$99</span>
                <s className="text-xl text-[#5F6E82]" aria-label="Bought separately: $147">$147</s>
                <span className="text-sm text-[#4A5A70] w-full">Bought separately, the three kits are $147.</span>
              </div>
              <a
                href={`${SHOP}/products/customer-care-automation-bundle-review-requests-maintenance-reminders-appointment-reminders-n8n-twilio`}
                className="px-6 py-4 bg-[#0B7FE0] text-white font-semibold rounded-3xl hover:bg-[#0968B8] transition-all inline-flex items-center justify-center gap-x-2 text-center"
              >
                Get the Bundle <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
