import Image from 'next/image'
import { HeroButton } from '@/components/ui/Button'

export function Hero() {
  return (
    <section className="relative w-full h-[810px] bg-[#fff5f0] overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Cotton Island lifestyle"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating product preview card — top right */}
      <div className="absolute top-[246px] right-[101px] w-[220px] flex flex-col gap-0 z-10">
        <div className="relative bg-[#f5f5f5] h-[300px] rounded-xl overflow-hidden">
          <Image
            src="/images/products/naely-tshirt.jpg"
            alt="NAELY T-SHIRT"
            fill
            className="object-contain p-4"
          />
          {/* Mini info card */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white rounded-lg p-3 w-[196px] flex flex-col gap-1">
            <p className="font-sans font-medium text-xl leading-[30px] text-[#0a0d12] tracking-[-0.4px]">
              NAELY T-SHIRT
            </p>
            <p className="font-sans font-normal text-base leading-6 text-[#717680] tracking-[-0.32px]">
              Rp188.000
            </p>
          </div>
        </div>
      </div>

      {/* Hero text + CTA */}
      <div className="absolute bottom-20 left-16 right-16 flex items-end justify-between max-w-[1312px]">
        <h1 className="font-sans font-medium text-5xl leading-[60px] text-white tracking-[-0.96px] flex-1 min-w-0">
          Timeless Style,<br />
          Everyday Comfort
        </h1>
        <div className="flex flex-col gap-3 items-start shrink-0">
          <p className="font-sans font-normal text-lg leading-7 text-white tracking-[-0.36px] w-[375px]">
            Quality clothing with clean designs that are easy to wear and effortless to style.
          </p>
          <HeroButton href="/shop">Explore Shop</HeroButton>
        </div>
      </div>

      {/* Wavy bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-10 overflow-hidden">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0 20C240 40 480 0 720 20C960 40 1200 0 1440 20V40H0V20Z" fill="#fff5f0" />
        </svg>
      </div>
    </section>
  )
}
