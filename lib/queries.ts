import { groq } from 'next-sanity'

// ─── Fragments ────────────────────────────────────────────────────────────────

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions, lqip } },
  hotspot,
  crop,
  alt
`

const seoFields = groq`seo { title, description }`

const variantFields = groq`
  _id,
  title,
  sku,
  price,
  compareAtPrice,
  stock,
  options[] { name, value },
  images[] { ${imageFields} }
`

const productCardFields = groq`
  _id,
  title,
  "slug": slug.current,
  price,
  compareAtPrice,
  available,
  featured,
  "image": images[0] { ${imageFields} },
  "category": category->{ _id, title, "slug": slug.current }
`

// ─── Homepage ────────────────────────────────────────────────────────────────

export const homepageSettingsQuery = groq`
  *[_type == "homepageSettings"][0] {
    announcement,
    hero {
      heading,
      subheading,
      ctaText,
      ctaLink,
      image { ${imageFields} }
    },
    featuredCollections[]-> {
      _id,
      title,
      "slug": slug.current,
      image { ${imageFields} }
    },
    featuredProducts[]-> { ${productCardFields} }
  }
`

// ─── Products ────────────────────────────────────────────────────────────────

export const allProductsQuery = groq`
  *[_type == "product"] | order(_createdAt desc) {
    ${productCardFields}
  }
`

export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    images[] { ${imageFields} },
    price,
    compareAtPrice,
    available,
    featured,
    tags,
    "category": category->{ _id, title, "slug": slug.current },
    "collections": collections[]->{ _id, title, "slug": slug.current },
    "variants": variants[]->{ ${variantFields} },
    ${seoFields}
  }
`

export const featuredProductsQuery = groq`
  *[_type == "product" && featured == true] | order(_createdAt desc) {
    ${productCardFields}
  }
`

export const allProductSlugsQuery = groq`
  *[_type == "product"] { "slug": slug.current }
`

// ─── Categories ───────────────────────────────────────────────────────────────

export const allCategoriesQuery = groq`
  *[_type == "category"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    image { ${imageFields} }
  }
`

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    image { ${imageFields} }
  }
`

export const productsByCategoryQuery = groq`
  *[_type == "product" && category->slug.current == $slug] | order(_createdAt desc) {
    ${productCardFields}
  }
`

// ─── Collections ─────────────────────────────────────────────────────────────

export const allCollectionsQuery = groq`
  *[_type == "collection"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    featured,
    image { ${imageFields} }
  }
`

export const collectionBySlugQuery = groq`
  *[_type == "collection" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    image { ${imageFields} },
    heroImage { ${imageFields} },
    featured,
    ${seoFields}
  }
`

export const productsByCollectionQuery = groq`
  *[_type == "product" && $collectionId in collections[]._ref] | order(_createdAt desc) {
    ${productCardFields}
  }
`

export const featuredCollectionsQuery = groq`
  *[_type == "collection" && featured == true] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    image { ${imageFields} }
  }
`
