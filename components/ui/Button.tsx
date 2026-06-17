import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'filter-active' | 'filter'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium transition-opacity hover:opacity-90 cursor-pointer'

  const variants = {
    primary: 'bg-white text-[#0a0d12] pl-6 pr-2 py-2 text-lg tracking-[-0.36px] shadow-[inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05)]',
    'filter-active': 'bg-[#faafcf] border-[1.5px] border-[#4f74af] text-[#0a0d12] px-5 py-2 text-base tracking-[-0.32px] shadow-[inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05)]',
    filter: 'bg-[#e9eaeb] text-[#535862] px-8 py-2 text-base font-normal tracking-[-0.32px]',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return <a href={href} className={classes}>{children}</a>
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function HeroButton({ children, href }: { children: ReactNode; href?: string }) {
  return (
    <a
      href={href ?? '/shop'}
      className="inline-flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 font-sans font-medium text-lg text-[#0a0d12] tracking-[-0.36px] shadow-[inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05)] hover:opacity-90 transition-opacity"
    >
      {children}
      <span className="flex items-center justify-center bg-[#5176b3] rounded-full p-1.5 size-7 shrink-0">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
          <path d="M4 10h12M12 6l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  )
}
