import Image from 'next/image'

interface ProductCardProps {
  name: string
  category: string
  price: string
  image: string
  imageStyle?: 'rounded' | 'square'
  href?: string
}

export function ProductCard({ name, category, price, image, imageStyle = 'rounded', href = '#' }: ProductCardProps) {
  const imageRadius = imageStyle === 'rounded' ? 'rounded-xl' : 'rounded-[2px]'

  return (
    <a href={href} className="flex flex-col gap-4 group min-w-0">
      <div className={`relative bg-white overflow-hidden ${imageRadius} h-[385px] shrink-0`}>
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 20vw"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="font-sans font-medium text-xl leading-[30px] text-[#0a0d12] tracking-[-0.4px] truncate">
          {name}
        </p>
        <p className="font-sans font-normal text-base leading-6 text-[#717680] tracking-[-0.32px]">
          {category}
        </p>
        <p className="font-sans font-medium text-xl leading-[30px] text-[#0a0d12] tracking-[-0.4px]">
          {price}
        </p>
      </div>
    </a>
  )
}
