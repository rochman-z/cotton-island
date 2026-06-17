const BENEFITS = [
  {
    title: 'Free Shipping',
    subtitle: 'Free shipping on every order above Rp300.000',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M3 8h18v14H3V8ZM21 12h5l3 4v6h-8V12Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="8" cy="22" r="2" stroke="white" strokeWidth="2" />
        <circle cx="24" cy="22" r="2" stroke="white" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Easy Return',
    subtitle: 'Simple, hassle-free returns within 7 days',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M5 16C5 21.523 9.477 26 15 26s10-4.477 10-10S20.523 6 15 6H9M9 6l4-4M9 6l4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Secure Payment',
    subtitle: 'Safe and trusted payment methods',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L6 7v8c0 5.55 4.27 10.74 10 12 5.73-1.26 10-6.45 10-12V7L16 3Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 16l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Customer Support',
    subtitle: 'Support whenever you need it',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M7 14a9 9 0 1 1 18 0v3a3 3 0 0 1-3 3h-1a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h1a9 9 0 0 0-16 0h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3v-3Z" stroke="white" strokeWidth="2" />
      </svg>
    ),
  },
]

export function BenefitsBar() {
  return (
    <section className="bg-[#5176b3] w-full px-16 py-0">
      <div className="flex items-stretch gap-4 w-full max-w-[1312px] mx-auto">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.title}
            className="flex flex-1 flex-col gap-5 items-center text-center py-10 min-w-0"
          >
            <div className="shrink-0">{benefit.icon}</div>
            <div className="flex flex-col gap-0 items-center">
              <p className="font-sans font-medium text-xl leading-[30px] text-white tracking-[-0.4px]">
                {benefit.title}
              </p>
              <p className="font-sans font-normal text-base leading-6 text-[#d5d7da] tracking-[-0.32px]">
                {benefit.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
