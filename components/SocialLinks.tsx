import { SOCIALS } from '@/lib/links'

function Icon({ name }: { name: string }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const
  switch (name) {
    case 'shopify':
      return (
        <svg {...common}>
          <path d="M6 7h12l1.2 14H4.8L6 7zm3.2 0V5.6a2.8 2.8 0 0 1 5.6 0V7h-1.6V5.6a1.2 1.2 0 0 0-2.4 0V7H9.2z" />
        </svg>
      )
    case 'gumroad':
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.9 14.6h-1.6l-.2-1.2a4.3 4.3 0 0 1-3 1.3c-2.4 0-4-1.9-4-4.6 0-2.8 1.8-4.8 4.4-4.8 2.1 0 3.7 1.1 4.1 3l-1.9.4c-.2-1-1-1.6-2.1-1.6-1.5 0-2.5 1.2-2.5 3 0 1.7.9 2.9 2.4 2.9 1.2 0 2.1-.7 2.3-1.8h-2.2v-1.6h4.3v5z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.6H7.8V14h2.7v8h3z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...common}>
          <path d="M23 7.2a2.8 2.8 0 0 0-2-2C19.3 4.7 12 4.7 12 4.7s-7.3 0-9 .5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 .5 12 29 29 0 0 0 1 16.8a2.8 2.8 0 0 0 2 2c1.7.5 9 .5 9 .5s7.3 0 9-.5a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .5-4.8 29 29 0 0 0-.5-4.8zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z" />
        </svg>
      )
    default:
      return null
  }
}

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#DCE3EB] bg-white text-[#0B2545] text-sm font-medium hover:border-[#0B7FE0] hover:text-[#0B7FE0] transition-colors"
          >
            <Icon name={s.icon} />
            <span>{s.name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
