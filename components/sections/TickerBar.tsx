export function TickerBar() {
  const items = ['Mix Freely', 'Match Boldly', 'Wear Happily', 'Mix Freely', 'Match Boldly', 'Wear Happily']

  return (
    <div className="bg-[#f76bae] overflow-hidden w-full">
      <div className="flex items-center gap-[60px] px-8 py-0 animate-ticker whitespace-nowrap" style={{ width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-[60px] shrink-0">
            <span className="font-sans font-medium text-5xl leading-[60px] text-white tracking-[-0.96px]">
              {item}
            </span>
            <span className="inline-block shrink-0">
              {i % 2 === 0 ? (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M20 2L23.5 14.5L36 18L23.5 21.5L20 34L16.5 21.5L4 18L16.5 14.5L20 2Z" fill="white" />
                </svg>
              ) : (
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="16" stroke="white" strokeWidth="2.5" />
                  <circle cx="20" cy="20" r="6" fill="white" />
                </svg>
              )}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
