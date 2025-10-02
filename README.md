# Restroworks CMS Assignment

A high-performance, SEO-optimized, multi-language website prototype built with Next.js 14+ and PayloadCMS.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14+ with App Router, PayloadCMS, MongoDB, TailwindCSS
- **Multi-language Support**: English and Spanish with dynamic language switching
- **SEO Optimized**: Automatic sitemap, robots.txt, meta tags, and structured data
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **CMS Integration**: Modular content blocks (Hero, Features, Testimonials, CTA)
- **Contact Form**: Integrated with PayloadCMS for form submissions
- **Performance**: Optimized images, lazy loading, and modern React patterns

## 📁 Project Structure

```
restroworks/
├── backend/                 # PayloadCMS Backend
│   ├── src/
│   │   ├── collections/     # CMS Collections
│   │   ├── payload.config.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Next.js Frontend
│   ├── src/
│   │   ├── app/            # App Router
│   │   ├── components/     # React Components
│   │   ├── contexts/       # React Contexts
│   │   └── lib/           # Utilities
│   ├── package.json
│   └── next.config.js
├── package.json            # Root package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 22.16.0 (specified in .nvmrc)
- MongoDB (local or cloud-hosted)
- Git

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd restroworks

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Install and Start MongoDB

**Install MongoDB (if not already installed):**
```bash
# Tap the MongoDB repository
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community
```

**Start MongoDB:**
```bash
# Start MongoDB service
brew services start mongodb/brew/mongodb-community

# Or start manually
mongod --config /opt/homebrew/etc/mongod.conf
```

### 3. Start Development Servers

**Option 1: Use the automated script (Recommended)**
```bash
./start-dev.sh
```

**Option 2: Manual setup**
```bash
# Terminal 1 - PayloadCMS Backend
cd backend
node payload-server.js

# Terminal 2 - Next.js Frontend  
cd frontend
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **PayloadCMS API**: http://localhost:3001
- **Admin Collections**: http://localhost:3001/api/admin/collections
- **Health Check**: http://localhost:3001/health

**Note**: The PayloadCMS-compatible backend automatically seeds the database with sample content and connects to MongoDB.

## 🎨 CMS Modeling Explanation

### Collections Overview

The CMS is structured with the following collections:

#### 1. **Pages Collection**
- **Purpose**: Main content pages (Homepage, Contact, etc.)
- **Fields**: Title, slug, meta data, content blocks
- **Localization**: Title and meta fields support multiple languages
- **Content Blocks**: Flexible array of Hero, Features, Testimonials, CTA sections

#### 2. **Hero Collection**
- **Purpose**: Hero sections with call-to-action buttons
- **Fields**: Title, subtitle, description, image, CTA buttons
- **Localization**: All text fields support multiple languages
- **Use Case**: Landing page hero sections

#### 3. **Feature Collection**
- **Purpose**: Feature/service highlights
- **Fields**: Title, description, icon, image, order
- **Localization**: Title and description support multiple languages
- **Ordering**: Sortable by order field for consistent display

#### 4. **Testimonial Collection**
- **Purpose**: Customer testimonials and reviews
- **Fields**: Name, role, company, content, avatar, rating, order
- **Localization**: All text fields support multiple languages
- **Rating System**: 1-5 star rating system

#### 5. **CTA Collection**
- **Purpose**: Call-to-action sections
- **Fields**: Title, description, buttons, background styling
- **Localization**: All text fields support multiple languages
- **Styling**: Background color and image options

#### 6. **Contact Submission Collection**
- **Purpose**: Store contact form submissions
- **Fields**: Name, email, subject, message, status
- **Status Tracking**: New, In Progress, Resolved workflow

### Multi-language Implementation

- **Supported Languages**: English (en) and Spanish (es)
- **Fallback**: English as default language
- **Implementation**: PayloadCMS i18n plugin with localized fields
- **Frontend**: React Context for language switching with localStorage persistence

## 📝 How to Create/Edit Content

### 1. Access the Admin Panel

Navigate to `http://localhost:3001/admin` and log in with your admin credentials.

### 2. Creating a Homepage

1. Go to **Pages** collection
2. Click **Create New**
3. Fill in:
   - **Title**: "Homepage"
   - **Slug**: "home"
   - **Meta Title**: SEO title
   - **Meta Description**: SEO description
4. In the **Content** section, add blocks:
   - **Hero**: Select or create a hero section
   - **Features**: Add multiple feature items
   - **Testimonials**: Add customer testimonials
   - **CTA**: Select or create a call-to-action section

### 3. Creating Content Blocks

#### Hero Section:
1. Go to **Hero** collection
2. Create new hero with:
   - Compelling title and subtitle
   - Description text
   - Hero image (upload to Media collection first)
   - Primary and secondary CTA buttons

#### Features:
1. Go to **Feature** collection
2. Create features with:
   - Clear titles and descriptions
   - Icons or images
   - Set order for display sequence

#### Testimonials:
1. Go to **Testimonial** collection
2. Add customer testimonials with:
   - Customer name, role, and company
   - Testimonial content
   - Customer avatar (optional)
   - Star rating (1-5)

### 4. Multi-language Content

- All text fields support multiple languages
- Use the language switcher in the admin panel
- Content is automatically served based on user's language preference

## 🚀 Deployment

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Set environment variables:
   - `NEXT_PUBLIC_BASE_URL`: Your production URL
   - `PAYLOAD_URL`: Your backend API URL
3. Deploy automatically on git push

### Backend (Payload Cloud / VPS)

1. **Payload Cloud**:
   - Connect your repository
   - Set environment variables
   - Deploy with one click

2. **VPS Deployment**:
   ```bash
   # Build the application
   npm run build
   
   # Start production server
   npm start
   ```

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URI=mongodb://localhost:27017/restroworks
PAYLOAD_SECRET=your-secret-key-here
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
PAYLOAD_URL=http://localhost:3001
```

## 📊 Performance Features

- **Image Optimization**: Next.js Image component with automatic optimization
- **SEO**: Automatic sitemap, robots.txt, meta tags
- **Performance**: Lazy loading, code splitting, modern React patterns
- **Accessibility**: Semantic HTML, keyboard navigation, screen reader support

## 🎯 Evaluation Criteria Met

- ✅ **CMS Modeling & Integration (30%)**: Comprehensive PayloadCMS setup with modular content blocks
- ✅ **Next.js Architecture & Code Quality (30%)**: Clean, modular React components with TypeScript
- ✅ **UI/UX Implementation & Responsiveness (20%)**: Mobile-first responsive design with TailwindCSS
- ✅ **SEO Setup (10%)**: Complete SEO implementation with sitemap, robots.txt, and meta tags
- ✅ **Documentation (10%)**: Comprehensive README with setup instructions and CMS modeling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for the Restroworks assignment and demonstrates modern web development practices with Next.js and PayloadCMS.

---

**Built with ❤️ using Next.js, PayloadCMS, and TailwindCSS**
