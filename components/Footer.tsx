import Image from 'next/image'
import Link from 'next/link'

const NAV_COLUMNS = [
  {
    title: 'Shop',
    links: ['New Arrivals', 'Best Sellers', 'Tops', 'Bottoms', 'Vests', 'Accessories'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Sustainability'],
  },
  {
    title: 'Help',
    links: ['FAQ', 'Shipping & Returns', 'Size Guide', 'Contact Us', 'Track Order'],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#5176b3] w-full">
      {/* Wavy top divider */}
      <div className="w-full overflow-hidden h-[60px] bg-[#fff5f0]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0V30Z" fill="#5176b3" />
        </svg>
      </div>

      <div className="flex items-start justify-between px-16 pt-16 pb-32 gap-8">
        {/* Brand column */}
        <div className="flex flex-col gap-6 items-start w-[316px] shrink-0">
          <div className="flex items-center justify-between w-full">
            {/* Logo */}
            <div className="relative h-20 w-32 shrink-0">
              <Image src="/images/logo.png" alt="Cotton Island" fill className="object-contain brightness-0 invert" />
            </div>
            {/* Social */}
            <div className="flex gap-3 items-center">
              <a
                href="https://instagram.com/cotton.island"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="border border-[#e9eaeb] rounded-full p-3 hover:bg-white/10 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="white" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X / Twitter"
                className="border border-[#e9eaeb] rounded-full p-3 hover:bg-white/10 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4l16 16M4 20L20 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </a>
            </div>
          </div>
          <p className="font-sans font-normal text-base leading-6 text-[#d5d7da] tracking-[-0.32px]">
            Quality clothing with clean designs that are easy to wear and effortless to style.
          </p>
        </div>

        {/* Nav columns */}
        <div className="flex gap-16 items-start flex-1 justify-end">
          {NAV_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <p className="font-sans font-medium text-base leading-6 text-white tracking-[-0.32px]">
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="font-sans font-normal text-base leading-6 text-[#d5d7da] tracking-[-0.32px] hover:text-white transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 px-16 py-6 flex items-center justify-between">
        <p className="font-sans font-normal text-sm text-[#d5d7da]">
          © 2026 Cotton Island. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
