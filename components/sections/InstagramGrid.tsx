import Image from 'next/image'

const PHOTOS = [
  { src: '/images/instagram/1.jpg', alt: 'Cotton Island Instagram 1' },
  { src: '/images/instagram/2.jpg', alt: 'Cotton Island Instagram 2', overlay: true },
  { src: '/images/instagram/3.jpg', alt: 'Cotton Island Instagram 3' },
  { src: '/images/instagram/4.jpg', alt: 'Cotton Island Instagram 4' },
  { src: '/images/instagram/5.jpg', alt: 'Cotton Island Instagram 5' },
]

export function InstagramGrid() {
  return (
    <section className="bg-[#fff5f0] w-full py-16 px-[38px] flex flex-col gap-8 items-center">
      {/* Header */}
      <div className="flex flex-col gap-1 items-center">
        <h2 className="font-sans font-medium text-[36px] leading-[44px] text-[#0a0d12] tracking-[-0.72px]">
          FOLLOW US ON
        </h2>
        <p className="font-sans font-normal text-xl leading-[30px] text-[#717680] tracking-[-0.4px]">
          @cotton.island
        </p>
      </div>

      {/* 5-column photo grid */}
      <div className="flex gap-4 items-center w-full max-w-[1364px]">
        {PHOTOS.map((photo, i) => (
          <a
            key={i}
            href="https://instagram.com/cotton.island"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex-1 h-[340px] bg-[#f5f5f5] rounded-xl overflow-hidden group"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="20vw"
            />
            {photo.overlay && (
              <>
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
              </>
            )}
          </a>
        ))}
      </div>
    </section>
  )
}
