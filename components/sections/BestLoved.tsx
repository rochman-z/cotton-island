'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/ui/ProductCard'

const ALL_PRODUCTS = [
  {
    name: 'ELODIE PANTS',
    category: 'PANTS',
    price: 'Rp248.000',
    image: '/images/products/elodie-pants.jpg',
    tags: ['New Arrival'],
  },
  {
    name: 'LINEA VEST DENIM LAYERING',
    category: 'VEST',
    price: 'Rp178.000',
    image: '/images/products/linea-vest.jpg',
    tags: ['Vest'],
  },
  {
    name: 'KAYYE VEST',
    category: 'VEST',
    price: 'Rp159.800',
    image: '/images/products/kayye-vest.jpg',
    tags: ['Vest'],
  },
  {
    name: 'POLO SHIRT RENNE',
    category: 'POLO UNISEX',
    price: 'Rp206.000',
    image: '/images/products/polo-renne.jpg',
    tags: ['New Arrival'],
  },
  {
    name: 'FLOWER T-SHIRT',
    category: 'SHIRT',
    price: 'Rp109.000',
    image: '/images/products/flower-tshirt.jpg',
    tags: ['New Arrival'],
  },
  {
    name: 'NAELY T-SHIRT',
    category: 'POLO UNISEX',
    price: 'Rp188.000',
    image: '/images/products/naely-tshirt.jpg',
    tags: ['New Arrival'],
  },
  {
    name: 'ELODIE PANTS',
    category: 'PANTS',
    price: 'Rp248.000',
    image: '/images/products/elodie-pants.jpg',
    tags: ['New Arrival'],
  },
  {
    name: 'KAYYE VEST',
    category: 'VEST',
    price: 'Rp159.800',
    image: '/images/products/kayye-vest.jpg',
    tags: ['Vest'],
  },
  {
    name: 'FLOWER T-SHIRT',
    category: 'SHIRT',
    price: 'Rp109.000',
    image: '/images/products/flower-tshirt.jpg',
    tags: ['New Arrival'],
  },
  {
    name: 'LINEA VEST DENIM LAYERING',
    category: 'VEST',
    price: 'Rp178.000',
    image: '/images/products/linea-vest.jpg',
    tags: ['Vest'],
  },
]

const FILTERS = ['All Categories', 'Vest', 'New Arrival']

export function BestLoved() {
  const [active, setActive] = useState('All Categories')

  const filtered = active === 'All Categories'
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter((p) => p.tags.includes(active))

  const rows = [filtered.slice(0, 5), filtered.slice(5, 10)].filter((r) => r.length > 0)

  return (
    <section className="bg-[#fff5f0] w-full px-16 py-24 flex flex-col gap-12 items-center">
      {/* Header */}
      <div className="flex flex-col gap-4 items-center max-w-[1344px] w-full">
        <h2 className="font-sans font-medium text-5xl leading-[60px] text-[#0a0d12] tracking-[-0.96px]">
          BEST LOVED
        </h2>
        <p className="font-sans font-normal text-lg leading-7 text-[#717680] tracking-[-0.36px]">
          The pieces our community keeps coming back for.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-3 items-center max-w-[1344px] w-full">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActive(filter)}
            className={[
              'rounded-full font-sans text-base leading-6 tracking-[-0.32px] px-5 py-2 transition-all cursor-pointer',
              active === filter
                ? 'bg-[#faafcf] border-[1.5px] border-[#4f74af] text-[#0a0d12] font-medium shadow-[inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05)]'
                : 'bg-[#e9eaeb] text-[#535862] font-normal px-8',
            ].join(' ')}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Product grids */}
      <div className="flex flex-col gap-10 w-full max-w-[1344px]">
        {rows.map((row, ri) => (
          <div key={ri} className="grid grid-cols-5 gap-4">
            {row.map((product, pi) => (
              <ProductCard
                key={`${ri}-${pi}`}
                {...product}
                imageStyle="square"
                href={`/products/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
