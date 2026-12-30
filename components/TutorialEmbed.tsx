'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import { LINKS } from '@/lib/links'

/** Click-to-play YouTube embed: shows the video thumbnail until the visitor presses play. */
export default function TutorialEmbed() {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-[#DCE3EB] bg-[#F4F7FB] shadow-sm">
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`${LINKS.tutorialEmbed}?autoplay=1&rel=0`}
          title="Missed-Call Text-Back with n8n & Twilio (Full Setup Guide)"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play the tutorial: Missed-Call Text-Back with n8n & Twilio (Full Setup Guide)"
          className="group absolute inset-0 w-full h-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/tutorial-thumbnail.jpg"
            alt=""
            width={480}
            height={360}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
          <span className="absolute inset-0 bg-[#0B2545]/15 group-hover:bg-[#0B2545]/25 transition-colors" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0B7FE0] text-white flex items-center justify-center shadow-lg group-hover:bg-[#0968B8] transition-colors">
            <Play size={30} className="ml-1" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  )
}
