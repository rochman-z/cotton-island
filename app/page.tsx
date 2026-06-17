import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/sections/Hero'
import { TickerBar } from '@/components/sections/TickerBar'
import { FreshlyDrops } from '@/components/sections/FreshlyDrops'
import { BestLoved } from '@/components/sections/BestLoved'
import { WhatTheySay } from '@/components/sections/WhatTheySay'
import { InstagramGrid } from '@/components/sections/InstagramGrid'
import { BenefitsBar } from '@/components/sections/BenefitsBar'
import { Footer } from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="flex flex-col items-center w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <TickerBar />
      <FreshlyDrops />
      <BestLoved />
      <WhatTheySay />
      <InstagramGrid />
      <BenefitsBar />
      <Footer />
    </main>
  )
}
