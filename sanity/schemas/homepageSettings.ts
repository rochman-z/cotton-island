import { defineArrayMember, defineField, defineType } from 'sanity'

export const homepageSettings = defineType({
  name: 'homepageSettings',
  title: 'Homepage Settings',
  type: 'document',
  // Treated as a singleton — only one document of this type should exist.
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({ name: 'subheading', title: 'Subheading', type: 'text', rows: 2 }),
        defineField({ name: 'ctaText', title: 'CTA Button Text', type: 'string' }),
        defineField({ name: 'ctaLink', title: 'CTA Link', type: 'string' }),
        defineField({
          name: 'image',
          title: 'Background Image',
          type: 'image',
          options: { hotspot: true },
        }),
      ],
    }),
    defineField({
      name: 'announcement',
      title: 'Announcement Banner',
      type: 'string',
      description: 'Shown in the top banner. Leave empty to hide.',
    }),
    defineField({
      name: 'featuredCollections',
      title: 'Featured Collections',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'collection' }] })],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'featuredProducts',
      title: 'Featured Products',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'product' }] })],
      validation: (Rule) => Rule.max(12),
    }),
  ],
  preview: {
    select: { title: 'hero.heading' },
    prepare({ title }) {
      return { title: title ?? 'Homepage Settings' }
    },
  },
})
