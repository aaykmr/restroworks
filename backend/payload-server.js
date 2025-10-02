require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());

// MongoDB connection
const connectDB = async () => {
  try {
    console.log('✅ MongoDB connecting',process.env.DATABASE_URI);
    const mongoURI = process.env.DATABASE_URI || 'mongodb://localhost:27017/restroworks';
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB connected successfully',process.env.DATABASE_URI);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// MongoDB Schemas
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

const mediaSchema = new mongoose.Schema({
  filename: String,
  mimeType: String,
  filesize: Number,
  width: Number,
  height: Number,
  alt: String,
  url: String,
}, { timestamps: true });

const heroSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: String,
  description: String,
  image: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  ctaText: String,
  ctaLink: String,
  secondaryCtaText: String,
  secondaryCtaLink: String,
}, { timestamps: true });

const featureSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  icon: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  image: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: String,
  company: String,
  content: { type: String, required: true },
  avatar: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  order: { type: Number, default: 0 },
}, { timestamps: true });

const ctaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  primaryCtaText: { type: String, required: true },
  primaryCtaLink: { type: String, required: true },
  secondaryCtaText: String,
  secondaryCtaLink: String,
  backgroundImage: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  backgroundColor: { type: String, default: '#3B82F6' },
}, { timestamps: true });

const pageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  meta: {
    title: String,
    description: String,
    image: { type: mongoose.Schema.Types.ObjectId, ref: 'Media' },
  },
  content: [{
    hero: { type: mongoose.Schema.Types.ObjectId, ref: 'Hero' },
    features: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Feature' }],
    testimonials: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Testimonial' }],
    cta: { type: mongoose.Schema.Types.ObjectId, ref: 'CTA' },
  }],
}, { timestamps: true });

const contactSubmissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'in-progress', 'resolved'], default: 'new' },
}, { timestamps: true });

// Models
const User = mongoose.model('User', userSchema);
const Media = mongoose.model('Media', mediaSchema);
const Hero = mongoose.model('Hero', heroSchema);
const Feature = mongoose.model('Feature', featureSchema);
const Testimonial = mongoose.model('Testimonial', testimonialSchema);
const CTA = mongoose.model('CTA', ctaSchema);
const Page = mongoose.model('Page', pageSchema);
const ContactSubmission = mongoose.model('ContactSubmission', contactSubmissionSchema);

// Mock data for development
const seedData = async () => {
  try {
    // Check if data already exists
    const existingPage = await Page.findOne({ slug: 'home' });
    if (existingPage) {
      console.log('📊 Database already seeded');
      return;
    }

    // Create mock media
    const heroImage = new Media({
      filename: 'hero-image.jpg',
      mimeType: 'image/jpeg',
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      alt: 'Modern web development',
      width: 800,
      height: 600,
    });
    await heroImage.save();

    // Create hero
    const hero = new Hero({
      title: 'Welcome to Restroworks',
      subtitle: 'Modern CMS Solutions',
      description: 'Build powerful, scalable websites with our cutting-edge technology stack.',
      image: heroImage._id,
      ctaText: 'Get Started',
      ctaLink: '/contact',
      secondaryCtaText: 'Learn More',
      secondaryCtaLink: '#features',
    });
    await hero.save();

    // Create features
    const features = await Feature.insertMany([
      {
        title: 'Modern Technology',
        description: 'Built with the latest web technologies for optimal performance.',
        order: 1,
      },
      {
        title: 'SEO Optimized',
        description: 'Automatic SEO optimization for better search engine rankings.',
        order: 2,
      },
      {
        title: 'Multi-language',
        description: 'Support for multiple languages with easy content management.',
        order: 3,
      },
    ]);

    // Create testimonials
    const testimonials = await Testimonial.insertMany([
      {
        name: 'John Doe',
        role: 'CEO',
        company: 'TechCorp',
        content: 'Restroworks has transformed our web presence. Highly recommended!',
        rating: 5,
        order: 1,
      },
      {
        name: 'Jane Smith',
        role: 'Developer',
        company: 'DevStudio',
        content: 'The CMS is incredibly intuitive and powerful.',
        rating: 5,
        order: 2,
      },
    ]);

    // Create CTA
    const cta = new CTA({
      title: 'Ready to Get Started?',
      description: 'Join thousands of developers who trust our platform.',
      primaryCtaText: 'Start Free Trial',
      primaryCtaLink: '/contact',
      secondaryCtaText: 'Contact Sales',
      secondaryCtaLink: '/contact',
    });
    await cta.save();

    // Create homepage
    const homePage = new Page({
      title: 'Homepage',
      slug: 'home',
      meta: {
        title: 'Restroworks - Modern CMS Solution',
        description: 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
      },
      content: [{
        hero: hero._id,
        features: features.map(f => f._id),
        testimonials: testimonials.map(t => t._id),
        cta: cta._id,
      }],
    });
    await homePage.save();

    console.log('🌱 Database seeded with mock data');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

// API Routes
app.get('/api/pages', async (req, res) => {
  try {
    const pages = await Page.find().populate('content.hero content.features content.testimonials content.cta');
    res.json(pages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new page
app.post('/api/pages', async (req, res) => {
  try {
    const { title, slug, meta } = req.body

    if (!title || !slug) {
      return res.status(400).json({ error: 'title and slug are required' })
    }

    const existing = await Page.findOne({ slug })
    if (existing) {
      return res.status(409).json({ error: 'A page with this slug already exists' })
    }

    const page = new Page({
      title,
      slug,
      meta: meta || {},
      content: [{}],
    })

    await page.save()

    return res.status(201).json(page)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
})

app.get('/api/pages/:slug', async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug })
      .populate('content.hero content.features content.testimonials content.cta');
    
    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }
    
    res.json(page);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/contact-submissions', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    const submission = new ContactSubmission({
      name,
      email,
      subject,
      message,
      status: 'new',
    });
    
    await submission.save();
    
    res.json({ 
      success: true, 
      message: 'Contact form submitted successfully',
      data: submission
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// List contact submissions
app.get('/api/contact-submissions', async (req, res) => {
  try {
    const submissions = await ContactSubmission.find().sort({ createdAt: -1 })
    res.json(submissions)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
});

// Admin routes (simplified)
app.get('/api/admin/collections', (req, res) => {
  res.json({
    collections: [
      { slug: 'users', label: 'Users' },
      { slug: 'media', label: 'Media' },
      { slug: 'pages', label: 'Pages' },
      { slug: 'hero', label: 'Hero' },
      { slug: 'feature', label: 'Feature' },
      { slug: 'testimonial', label: 'Testimonial' },
      { slug: 'cta', label: 'CTA' },
      { slug: 'contact-submissions', label: 'Contact Submissions' },
    ]
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Admin panel
app.get('/admin', (req, res) => {
  res.sendFile(require('path').join(__dirname, 'admin.html'));
});

// Start server
const startServer = async () => {
  await connectDB();
  await seedData();
  
  app.listen(PORT, () => {
    console.log(`🚀 PayloadCMS-compatible server running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`📄 API: http://localhost:${PORT}/api/pages`);
    console.log(`📧 Contact: http://localhost:${PORT}/api/contact-submissions`);
    console.log(`🔧 Admin: http://localhost:${PORT}/api/admin/collections`);
  });
};

startServer();
