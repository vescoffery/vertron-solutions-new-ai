import { ArrowRight, Check, Mail, MapPin, PlayCircle } from 'lucide-react'
import Navbar from '@/components/Navbar'
import CustomerCareKits from '@/components/CustomerCareKits'
import Reveal from '@/components/Reveal'
import TutorialEmbed from '@/components/TutorialEmbed'
import SocialLinks from '@/components/SocialLinks'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import { LINKS, TRADES, tradeUrl, SERVICE_AREA, EMAIL_ADDRESS } from '@/lib/links'

const STEPS = [
  {
    num: '01',
    title: 'A customer calls and you can’t answer',
    desc: 'You’re on a roof, in an attic, in the middle of a panel job, or with a customer. The unanswered call is forwarded from your business phone to your Twilio number.',
  },
  {
    num: '02',
    title: 'They get a text back within seconds',
    desc: 'The caller gets a friendly text from your business, such as “Sorry we missed your call…”, with a separate after-hours message.',
  },
  {
    num: '03',
    title: 'Replies are sorted',
    desc: 'When they reply, AI (Grok) sorts the message as Emergency, Quote, Booking or General and sends a short, safe reply. Without an AI key, safe fallback replies are used.',
  },
  {
    num: '04',
    title: 'You follow up',
    desc: 'Every missed call and reply is logged in your Google Sheets lead log, and you get a text alert for missed calls and urgent emergencies. STOP replies are honored and recorded.',
  },
]

const FAQ = [
  {
    q: 'Do I keep my current business number?',
    a: 'Yes. Unanswered calls are forwarded from your business phone to your Twilio number, so customers keep calling the number they know.',
  },
  {
    q: 'Who owns the accounts and data?',
    a: 'You do. Everything is built in your own n8n, Twilio and Google accounts.',
  },
  {
    q: 'Do I need the $49 kit first?',
    a: 'No. Done-For-You Setup includes the workflows and configuration.',
  },
  {
    q: 'How long does setup take?',
    a: 'Your system is live within 5 business days after we have access to your accounts and your details. US carrier registration (A2P 10DLC) is reviewed by the carriers, usually takes 1 to 3 weeks, and is separate.',
  },
  {
    q: 'What is the difference between Standard and Premium?',
    a: 'Premium adds AI reply triage tuning, A2P 10DLC registration help, custom message scripts for your trade, and 30 days of priority support.',
  },
  {
    q: 'Is the Care Plan required?',
    a: 'No. It is optional, billed monthly at $99/month, and you can cancel anytime.',
  },
  {
    q: 'Are there other costs?',
    a: 'Usage fees from Twilio, n8n, Google and xAI, and Twilio number or A2P 10DLC registration fees, are paid by you directly to those providers and are not included.',
  },
]

const primaryBtn =
  'px-7 sm:px-10 py-4 sm:py-5 bg-[#0B7FE0] text-white font-semibold rounded-3xl text-lg sm:text-xl hover:bg-[#0968B8] transition-all inline-flex items-center justify-center gap-x-3 group'
const secondaryBtn =
  'px-7 sm:px-10 py-4 sm:py-5 border border-[#B9C5D3] hover:bg-[#F4F7FB] font-semibold rounded-3xl text-lg sm:text-xl transition-all inline-flex items-center justify-center gap-x-3'

export default function HomePage() {
  return (
    <div className="bg-white text-[#0B2545] overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="max-w-screen-2xl mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center px-5 py-1.5 rounded-3xl border border-[#DCE3EB] mb-8 text-sm">
              <div className="flex items-center gap-x-2">
                <div className="w-1.5 h-1.5 bg-[#0B7FE0] rounded-full animate-pulse" />
                <span className="font-medium tracking-[1.5px] text-xs">FOR HOME SERVICE CONTRACTORS · CHARLOTTE AREA</span>
              </div>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-[76px] leading-[0.98] tracking-[-2px] sm:tracking-[-4px]">
              Missed a call?
              <br />
              <span className="bg-gradient-to-r from-[#0B7FE0] to-[#3AA0F0] bg-clip-text text-transparent">Text them back automatically.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg sm:text-2xl text-[#3B4A60] tracking-tight">
              Vertron Solutions sets up missed-call text-back and lead follow-up for HVAC, plumbing, electrical, roofing,
              general contractor and landscaping businesses. Callers you miss get a friendly text from your business, and
              you keep your current business number.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href={LINKS.doneForYou} className={primaryBtn}>
                Get Done-For-You Setup <ArrowRight className="group-hover:translate-x-1 transition" />
              </a>
              <a href="#tutorial" className={secondaryBtn}>
                <PlayCircle size={22} /> Watch the Tutorial
              </a>
            </div>

            <p className="mt-6 text-[#56657A] text-sm sm:text-base">
              Prefer to do it yourself?{' '}
              <a href={LINKS.diyKit} className="text-[#0B7FE0] hover:underline">
                Get the $49 Missed-Call Text-Back Kit
              </a>
            </p>
          </div>

          {/* Illustrative text exchange, labeled as an example */}
          <div className="lg:col-span-5">
            <div className="border border-[#DCE3EB] bg-white rounded-3xl p-6 sm:p-8 max-w-md shadow-[0_20px_50px_-30px_rgba(11,37,69,0.35)] mx-auto lg:ml-auto">
              <div className="flex items-center justify-between text-xs text-[#5F6E82] tracking-[2px] font-semibold">
                <span>EXAMPLE TEXT-BACK</span>
                <span className="text-[#0B7FE0]">MISSED CALL</span>
              </div>
              <div className="mt-6 space-y-4">
                <div className="bg-[#F4F7FB] border border-[#DCE3EB] rounded-2xl rounded-tl-sm px-4 py-3 text-[#1B2A41] max-w-[90%]">
                  Sorry we missed your call. This is your local contractor. How can we help? Reply here and we’ll get back to you.
                </div>
                <div className="bg-[#0B7FE0] text-white rounded-2xl rounded-tr-sm px-4 py-3 ml-auto max-w-[80%] font-medium">
                  Hi, I need a quote for a repair. Can someone call me back?
                </div>
                <div className="bg-[#F4F7FB] border border-[#DCE3EB] rounded-2xl rounded-tl-sm px-4 py-3 text-[#1B2A41] max-w-[90%]">
                  Thanks! We’ve got your message and will follow up shortly.
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-[#DCE3EB] flex items-center gap-3 text-sm text-[#4A5A70]">
                <Check size={18} className="text-[#0B7FE0]" /> Lead logged in your Google Sheets lead log
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trade bar */}
      <div className="border-y border-[#DCE3EB] py-6 sm:py-8">
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 text-[#5F6E82] text-xs sm:text-sm font-medium tracking-[2px] flex flex-wrap justify-center lg:justify-between gap-x-10 gap-y-4">
          {TRADES.map((t) => (
            <a key={t.slug} href={tradeUrl(t.slug)} className="hover:text-[#0B7FE0] transition-colors uppercase">
              {t.name}
            </a>
          ))}
        </div>
      </div>

      {/* Problem */}
      <section className="max-w-screen-2xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16">
        <Reveal>
        <div className="max-w-3xl">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">THE PROBLEM</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3">
            When you’re on the job, the phone still rings.
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-[#3B4A60]">
            When you’re on a roof, in an attic, up a ladder, or with a customer, calls go unanswered, and many callers just
            dial the next company. Missed-call text-back keeps the conversation going until you can follow up.
          </p>
        </div>
        </Reveal>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[#DCE3EB]">
        <Reveal>
        <div className="max-w-xl mb-12 sm:mb-16">
          <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">HOW IT WORKS</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3">From missed call to logged lead.</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step) => (
            <div key={step.num}>
              <div className="font-mono text-5xl sm:text-6xl font-bold text-[#0B2545]/15">{step.num}</div>
              <div className="font-semibold text-xl sm:text-2xl mt-5 tracking-tight">{step.title}</div>
              <div className="text-[#4A5A70] mt-3 leading-relaxed">{step.desc}</div>
            </div>
          ))}
        </div>
        </Reveal>
      </section>

      {/* Lead follow-up */}
      <section id="follow-up" className="scroll-mt-20 border-t border-[#DCE3EB] bg-[#F4F7FB]">
        <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <SectionHeader label="LEAD FOLLOW-UP" title="Keep quotes and web leads from going cold." className="max-w-3xl" />
          <p className="mt-6 max-w-2xl text-lg text-[#3B4A60]">
            Missed calls are only part of it. If you want to follow up on estimates or website inquiries too, these
            do-it-yourself kits are built for the same trades.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="border border-[#DCE3EB] bg-white p-7 sm:p-9 rounded-3xl flex flex-col">
              <div className="font-semibold text-2xl sm:text-3xl tracking-tight">Quote Follow-Up &amp; Reactivation</div>
              <p className="mt-4 text-[#3B4A60] leading-relaxed flex-1">
                A five-touch SMS and email follow-up sequence for estimates you sent, on days 1, 3, 7, 14 and 30. It stops
                or pauses when a quote is booked or declined, or when the customer replies or texts STOP.
              </p>
              <a href={LINKS.quoteFollowUp} className="mt-7 inline-flex items-center gap-2 font-semibold text-[#0B7FE0] hover:underline">
                See the Quote Follow-Up Pack <ArrowRight size={18} />
              </a>
            </div>
            <div className="border border-[#DCE3EB] bg-white p-7 sm:p-9 rounded-3xl flex flex-col">
              <div className="font-semibold text-2xl sm:text-3xl tracking-tight">Speed-to-Lead for Website Forms</div>
              <p className="mt-4 text-[#3B4A60] leading-relaxed flex-1">
                Connects your website contact form to n8n, Twilio and Google Sheets so new leads get a helpful text,
                urgent jobs alert your phone, and follow-ups continue until you mark the job booked.
              </p>
              <a href={LINKS.speedToLead} className="mt-7 inline-flex items-center gap-2 font-semibold text-[#0B7FE0] hover:underline">
                See the Speed-to-Lead Kit <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* Customer care kits */}
      <CustomerCareKits />

      {/* Trades */}
      <section id="trades" className="scroll-mt-20 border-t border-[#DCE3EB] bg-[#F4F7FB]">
        <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <SectionHeader label="TRADES WE SERVE" title="Built for home service pros." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {TRADES.map((t) => (
              <a
                key={t.slug}
                href={tradeUrl(t.slug)}
                className="group border border-[#DCE3EB] bg-white p-7 sm:p-8 rounded-3xl hover:border-[#0B7FE0]/60 hover:-translate-y-1 transition-all"
              >
                <div className="font-semibold text-2xl sm:text-3xl tracking-tight">{t.name}</div>
                <div className="mt-3 text-[#4A5A70] leading-relaxed">{t.blurb}</div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B7FE0]">
                  Shop {t.name} automation <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                </div>
              </a>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-t border-[#DCE3EB]">
        <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <SectionHeader label="PRICING" title="Choose how hands-on you want to be." />
          <p className="mt-6 max-w-2xl text-lg text-[#3B4A60]">
            Have us set it up, have us keep it running, or set it up yourself. Every option is built in your own accounts.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12 items-stretch">
            {/* Done-For-You */}
            <div className="border border-[#0B7FE0]/50 bg-white p-7 sm:p-9 rounded-3xl flex flex-col relative">
              <div className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-[#0B7FE0] text-white text-xs font-semibold tracking-wide">
                WE SET IT UP
              </div>
              <div className="font-semibold text-2xl sm:text-3xl tracking-tight mt-2">Done-For-You Setup</div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-5xl">$297</span>
                <span className="text-[#4A5A70]">or $497</span>
              </div>
              <ul className="mt-6 space-y-3 text-[#3B4A60] flex-1">
                {[
                  'Standard ($297): one location, all 4 n8n workflows imported and configured',
                  'Twilio, Google Sheets and call forwarding connected, with full test calls',
                  '30-minute handoff call',
                  'Premium ($497): adds AI reply triage tuning, A2P 10DLC registration help, custom trade scripts and 30 days of priority support',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={18} className="text-[#0B7FE0] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={LINKS.doneForYou}
                className="mt-8 px-6 py-4 bg-[#0B7FE0] text-white font-semibold rounded-3xl text-center hover:bg-[#0968B8] transition-all"
              >
                Order Done-For-You Setup
              </a>
            </div>

            {/* Care Plan */}
            <div className="border border-[#DCE3EB] bg-white p-7 sm:p-9 rounded-3xl flex flex-col">
              <div className="font-semibold text-2xl sm:text-3xl tracking-tight">Automation Care Plan</div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-5xl">$99</span>
                <span className="text-[#4A5A70]">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-[#3B4A60] flex-1">
                {[
                  'Monitoring: we check that your workflows are running',
                  'Fixes for workflow problems',
                  'Message tweaks as your hours, services or wording change',
                  'Monthly report of missed calls, text-backs and leads',
                  'Priority email support. Cancel anytime.',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={18} className="text-[#0B7FE0] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={LINKS.carePlan}
                className="mt-8 px-6 py-4 border border-[#B9C5D3] font-semibold rounded-3xl text-center hover:bg-[#0B7FE0] hover:text-white hover:border-[#0B7FE0] transition-all"
              >
                Add the Care Plan
              </a>
            </div>

            {/* DIY */}
            <div className="border border-[#DCE3EB] bg-white p-7 sm:p-9 rounded-3xl flex flex-col">
              <div className="font-semibold text-2xl sm:text-3xl tracking-tight">Missed-Call Text-Back Kit</div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-5xl">$49</span>
                <span className="text-[#4A5A70]">one-time</span>
              </div>
              <ul className="mt-6 space-y-3 text-[#3B4A60] flex-1">
                {[
                  'Do it yourself: instant download',
                  '4 import-ready n8n workflows',
                  'Setup and compliance guides, plus trade SMS scripts',
                  'Google Sheets lead log',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={18} className="text-[#0B7FE0] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={LINKS.diyKit}
                className="mt-8 px-6 py-4 border border-[#B9C5D3] font-semibold rounded-3xl text-center hover:bg-[#0B7FE0] hover:text-white hover:border-[#0B7FE0] transition-all"
              >
                Get the $49 Kit
              </a>
            </div>
          </div>

          <p className="mt-8 text-sm text-[#56657A] max-w-3xl">
            Usage fees from Twilio, n8n, Google and xAI are paid by you directly to those providers. Done-For-You Setup
            comes with a 14-day fix-or-refund promise.{' '}
            <a href={LINKS.doneForYouPage} className="text-[#0B7FE0] hover:underline">
              See how Done-For-You works
            </a>
            .
          </p>
          <p className="mt-4 text-sm text-[#3B4A60]">
            Already ordered setup?{' '}
            <a href="/intake" className="font-semibold text-[#0968B8] underline underline-offset-2">
              Fill out your intake form
            </a>
          </p>
        </div>
        </Reveal>
      </section>

      {/* Tutorial */}
      <section id="tutorial" className="scroll-mt-20 border-t border-[#DCE3EB] bg-[#F4F7FB]">
        <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <SectionHeader label="TUTORIAL" title="See the full setup." />
              <p className="mt-6 text-lg text-[#3B4A60]">
                Watch “Missed-Call Text-Back with n8n &amp; Twilio (Full Setup Guide)” to see exactly how it works, step by
                step.
              </p>
              <a href={LINKS.tutorial} className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0B7FE0] hover:underline">
                Watch on YouTube <ArrowRight size={18} />
              </a>
            </div>
            <div className="lg:col-span-7">
              <TutorialEmbed />
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-[#DCE3EB]">
        <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <SectionHeader label="FAQ" title="Common questions." />
            </div>
            <div className="lg:col-span-8 space-y-4">
              {FAQ.map((item) => (
                <details key={item.q} className="group border border-[#DCE3EB] rounded-3xl bg-white px-6 py-5">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-lg sm:text-xl">
                    {item.q}
                    <span className="text-[#0B7FE0] text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-[#3B4A60] leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* Service area + contact */}
      <section id="contact" className="scroll-mt-20 border-t border-[#DCE3EB]">
        <Reveal>
        <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-[#0B7FE0] text-xs font-semibold tracking-[3px]">SERVICE AREA</div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mt-3">Local to the Charlotte area.</h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {SERVICE_AREA.map((city) => (
                  <span key={city} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-3xl border border-[#C5D0DC] text-[#1B2A41]">
                    <MapPin size={16} className="text-[#0B7FE0]" /> {city}
                  </span>
                ))}
              </div>
            </div>
            <div className="border border-[#DCE3EB] bg-white rounded-3xl p-7 sm:p-10">
              <h3 className="font-display text-3xl sm:text-4xl tracking-tighter">Ready to stop losing missed calls?</h3>
              <p className="mt-4 text-[#3B4A60] text-lg">
                Order Done-For-You Setup, or email us with questions about your business first.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a href={LINKS.doneForYou} className={primaryBtn.replace('text-lg sm:text-xl', 'text-base sm:text-lg')}>
                  Get Setup <ArrowRight className="group-hover:translate-x-1 transition" />
                </a>
                <a href={LINKS.email} className={secondaryBtn.replace('text-lg sm:text-xl', 'text-base sm:text-lg')}>
                  <Mail size={20} /> Email Us
                </a>
              </div>
              <a href={LINKS.email} className="mt-5 inline-block text-[#56657A] hover:text-[#0B7FE0] break-all">
                {EMAIL_ADDRESS}
              </a>
              <div className="mt-7 pt-6 border-t border-[#DCE3EB]">
                <div className="text-xs font-semibold tracking-[3px] text-[#5F6E82] mb-3">FIND US ONLINE</div>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  )
}
