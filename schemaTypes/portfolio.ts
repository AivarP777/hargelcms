import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'portfolioItem',
  title: 'Portfolio item',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Järjekord',
      type: 'number',
      description: 'Mida väiksem number, seda varem kuvatakse.',
    }),
    defineField({
      name: 'label',
      title: 'Label (nt Commercial)',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Pealkiri',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Kirjeldus',
      type: 'text',
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (Wistia/Vimeo embed)',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'label',
    },
  },
})
