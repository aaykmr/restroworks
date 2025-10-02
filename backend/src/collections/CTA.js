module.exports = {
  slug: 'cta',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'primaryCtaText',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'primaryCtaLink',
      type: 'text',
      required: true,
    },
    {
      name: 'secondaryCtaText',
      type: 'text',
      localized: true,
    },
    {
      name: 'secondaryCtaLink',
      type: 'text',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'backgroundColor',
      type: 'text',
      defaultValue: '#3B82F6',
    },
  ],
}
