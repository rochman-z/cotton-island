'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export function Navbar() {
  const [cartCount] = useState(0)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <div className="w-full max-w-[1312px] bg-white rounded-full flex items-center justify-between px-6 py-2 shadow-[1px_38px_41.5px_rgba(0,0,0,0.10),1px_152px_76px_rgba(0,0,0,0.09),0px_341px_102.5px_rgba(0,0,0,0.05),0px_606px_121px_rgba(0,0,0,0.01),1px_947px_125px_rgba(0,0,0,0)]">
        {/* Left links */}
        <div className="flex items-center gap-1">
          <Link href="/shop" className="px-4 py-1 font-sans font-normal text-lg text-[#5176b2] tracking-[-0.36px] whitespace-nowrap hover:opacity-70 transition-opacity">
            SHOP
          </Link>
          <Link href="/sale" className="px-4 py-1 font-sans font-normal text-lg text-[#d92d20] tracking-[-0.36px] whitespace-nowrap hover:opacity-70 transition-opacity">
            ON SALE
          </Link>
        </div>

        {/* Center logo */}
        <Link href="/" className="relative h-10 w-16 shrink-0">
          <Image src="/images/logo.png" alt="Cotton Island" fill className="object-contain" priority />
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <button className="px-4 py-1 font-sans font-normal text-lg text-[#5176b2] tracking-[-0.36px] whitespace-nowrap hover:opacity-70 transition-opacity">
            SEARCH
          </button>
          <Link href="/cart" className="px-4 py-1 font-sans font-normal text-lg text-[#5176b2] tracking-[-0.36px] whitespace-nowrap hover:opacity-70 transition-opacity">
            CART ({cartCount})
          </Link>
        </div>
      </div>
    </nav>
  )
}
