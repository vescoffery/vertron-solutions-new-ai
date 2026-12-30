/* Crops of the supplied Vertron Solutions logo artwork (not redrawn). */

export function LogoLockup({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-x-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/emblem.png"
        alt=""
        width={457}
        height={480}
        className="h-8 min-[360px]:h-10 sm:h-11 w-auto"
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/wordmark.png"
        alt="Vertron Solutions"
        width={1025}
        height={240}
        className="h-[22px] min-[360px]:h-7 sm:h-8 w-auto"
        decoding="async"
      />
    </span>
  )
}

export function LogoFull({ className = '' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo-full.png"
      alt="Vertron Solutions: AI processing. Intelligent solutions."
      width={1070}
      height={1200}
      className={className}
      decoding="async"
    />
  )
}
