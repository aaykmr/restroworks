module.exports = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'meta',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'content',
      type: 'array',
      fields: [
        {
          name: 'hero',
          type: 'relationship',
          relationTo: 'hero',
        },
        {
          name: 'features',
          type: 'relationship',
          relationTo: 'feature',
          hasMany: true,
        },
        {
          name: 'testimonials',
          type: 'relationship',
          relationTo: 'testimonial',
          hasMany: true,
        },
        {
          name: 'cta',
          type: 'relationship',
          relationTo: 'cta',
        },
      ],
    },
  ],
}
