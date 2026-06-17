import { ProductCard } from '@/components/ui/ProductCard'

const FRESHLY_DROPS = [
  {
    name: 'NAELY T-SHIRT',
    category: 'POLO UNISEX',
    price: 'Rp188.000',
    image: '/images/products/naely-tshirt.jpg',
  },
  {
    name: 'KAYYE VEST',
    category: 'VEST',
    price: 'Rp159.800',
    image: '/images/products/kayye-vest.jpg',
  },
  {
    name: 'LINEA VEST DENIM LAYERING',
    category: 'VEST',
    price: 'Rp178.000',
    image: '/images/products/linea-vest.jpg',
  },
  {
    name: 'POLO SHIRT RENNE',
    category: 'POLO UNISEX',
    price: 'Rp206.000',
    image: '/images/products/polo-renne.jpg',
  },
  {
    name: 'FLOWER T-SHIRT',
    category: 'SHIRT',
    price: 'Rp109.000',
    image: '/images/products/flower-tshirt.jpg',
  },
]

export function FreshlyDrops() {
  return (
    <section className="bg-[#fff5f0] w-full px-16 py-24 flex flex-col gap-12 items-center">
      {/* Header */}
      <div className="flex flex-col gap-4 items-center max-w-[1344px] w-full">
        <h2 className="font-sans font-medium text-5xl leading-[60px] text-[#0a0d12] tracking-[-0.96px]">
          FRESHLY DROPS
        </h2>
        <div className="text-center">
          <p className="font-sans font-normal text-lg leading-7 text-[#717680] tracking-[-0.36px]">
            New arrivals designed to fit seamlessly
          </p>
          <p className="font-sans font-normal text-lg leading-7 text-[#717680] tracking-[-0.36px]">
            into your everyday style.
          </p>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-5 gap-4 w-full max-w-[1344px]">
        {FRESHLY_DROPS.map((product) => (
          <ProductCard
            key={product.name}
            {...product}
            imageStyle="rounded"
            href={`/products/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
          />
        ))}
      </div>
    </section>
  )
}
