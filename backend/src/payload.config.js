const { buildConfig } = require('payload/config')
const { webpackBundler } = require('@payloadcms/bundler-webpack')
const { mongooseAdapter } = require('@payloadcms/db-mongodb')
const { slateEditor } = require('@payloadcms/richtext-slate')

const Users = require('./collections/Users')
const Media = require('./collections/Media')
const Pages = require('./collections/Pages')
const Hero = require('./collections/Hero')
const Feature = require('./collections/Feature')
const Testimonial = require('./collections/Testimonial')
const CTA = require('./collections/CTA')
const ContactSubmission = require('./collections/ContactSubmission')

module.exports = buildConfig({
  admin: {
    user: Users.slug,
    bundler: webpackBundler(),
  },
  editor: slateEditor({}),
  collections: [
    Users,
    Media,
    Pages,
    Hero,
    Feature,
    Testimonial,
    CTA,
    ContactSubmission,
  ],
  typescript: {
    outputFile: require('path').resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    schemaOutputFile: require('path').resolve(__dirname, 'generated-schema.graphql'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || 'mongodb://localhost:27017/restroworks',
  }),
  i18n: {
    supportedLanguages: {
      en: 'English',
      hi: 'हिंदी',
    },
    fallbackLanguage: 'en',
  },
})
