import Image from 'next/image'

export function WhatTheySay() {
  return (
    <section className="bg-[#fff5f0] w-full py-16 flex flex-col gap-8 items-center overflow-hidden">
      {/* Header */}
      <div className="flex flex-col gap-1 items-center">
        <h2 className="font-sans font-medium text-[36px] leading-[44px] text-[#0a0d12] tracking-[-0.72px]">
          WHAT THEY SAY
        </h2>
        <p className="font-sans font-normal text-xl leading-[30px] text-[#717680] tracking-[-0.4px]">
          @cotton.island
        </p>
      </div>

      {/* Three cards — varying heights matching Figma */}
      <div className="flex gap-4 items-end justify-center w-full px-4 max-w-[1440px]">
        {/* Card 1 — 480px */}
        <div className="relative bg-[#f5f5f5] rounded-xl overflow-hidden flex-1 h-[480px]">
          <Image
            src="/images/instagram/1.jpg"
            alt="Customer photo 1"
            fill
            className="object-cover"
          />
        </div>

        {/* Card 2 — 640px (middle, taller) with Instagram overlay */}
        <div className="relative bg-[#f5f5f5] rounded-xl overflow-hidden flex-1 h-[640px]">
          <Image
            src="/images/instagram/2.jpg"
            alt="Customer photo 2"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/25 border border-[#e9eaeb] rounded-full p-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="white" />
              </svg>
            </div>
          </div>
        </div>

        {/* Card 3 — 720px (tallest) with caption card */}
        <div className="relative bg-[#f5f5f5] rounded-xl overflow-hidden w-[520px] h-[720px] shrink-0">
          <Image
            src="/images/what-they-say.jpg"
            alt="Featured customer photo"
            fill
            className="object-cover object-top"
          />
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white rounded-lg p-4 w-[496px]">
            <p className="font-sans font-medium text-lg leading-7 text-[#0a0d12] tracking-[-0.36px]">
              Perfect for everyday styling
            </p>
            <p className="font-sans font-normal text-base leading-6 text-[#717680] tracking-[-0.32px] mt-1">
              The color goes with everything, and it instantly makes a simple outfit look more put together.
            </p>
          </div>
        </div>

        {/* Card 4 — 640px */}
        <div className="relative bg-[#f5f5f5] rounded-xl overflow-hidden flex-1 h-[640px]">
          <Image
            src="/images/instagram/4.jpg"
            alt="Customer photo 4"
            fill
            className="object-cover"
          />
        </div>

        {/* Card 5 — 480px */}
        <div className="relative bg-[#f5f5f5] rounded-xl overflow-hidden flex-1 h-[480px]">
          <Image
            src="/images/instagram/5.jpg"
            alt="Customer photo 5"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
