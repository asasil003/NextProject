# Creative Studio - Design Agency Home Page

A modern, responsive design agency website built with **Next.js 13+**, **TypeScript**, and **Tailwind CSS**. This project showcases a professional and creative portfolio with smooth animations and a polished user experience.

## 🎯 Features

### ✨ Core Sections
- **Hero Section** - Eye-catching landing section with CTA buttons and animated background
- **Services Section** - Showcase of 4 core services with hover effects
- **Portfolio Section** - Filterable grid layout displaying 6 projects with hover animations
- **Contact Section** - Fully functional contact form with validation and feedback

### 🎨 Design & UX
- Responsive mobile-first design
- Smooth scroll navigation with sticky header
- Gradient backgrounds and accent colors
- Hover effects and interactive elements
- Professional typography and spacing
- Clean, modern aesthetic

### ⚡ Technical Features
- Next.js 13+ App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Component-based architecture
- Image optimization with Next/Image
- Form validation with error handling
- SEO metadata implementation
- Smooth animations and transitions
- Mobile hamburger menu

### 🎁 Bonus Features
- Tailwind CSS integration
- Custom animations (fade-in, slide-in effects)
- SVG illustrations
- Contact form with success messages
- Social media links
- Dark mode friendly design
- Accessible form inputs
- Performance optimized

## 📁 Project Structure

```
.
├── app/
│   ├── components/
│   │   ├── Navigation.tsx       # Sticky navigation bar
│   │   ├── HeroSection.tsx      # Hero section with CTA
│   │   ├── ServicesSection.tsx  # Services cards
│   │   ├── PortfolioSection.tsx # Portfolio grid
│   │   ├── ContactSection.tsx   # Contact form
│   │   └── Footer.tsx           # Footer with links
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Main homepage
│   └── globals.css              # Global styles and animations
├── public/                      # Static assets
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS config
├── next.config.js              # Next.js config
├── .eslintrc.json              # ESLint rules
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🚀 Getting Started

- Node.js 16.8+ 

## 🎯 Section Details

### Hero Section
- Agency branding and tagline
- Call-to-action button "Get Started"
- Secondary button "View Our Work"
- Statistics display (Projects, Clients, Team Members)
- Animated SVG illustration
- Gradient background with decorative elements

### Services Section
- 4 service cards with icons:
  - 🎨 UI/UX Design
  - 💻 Web Development
  - ✨ Branding
  - 📈 Digital Marketing
- Hover scale effects
- Icon backgrounds with gradients
- Smooth transitions

### Portfolio Section
- Grid layout (3-6 projects)
- Category filter buttons (All, UI/UX, Web Dev, Branding)
- Project cards with images
- Hover overlay with project details
- Responsive grid that adapts to screen size
- Image lazy loading

### Contact Section
- Form with validation:
  - Name (required)
  - Email (required, valid format)
  - Message (required, min 10 chars)
- Error messages for invalid input
- Success message on submission
- Loading state with visual feedback
- Contact information sidebar
- Social media links



### Content
Update content directly in component files:
- Agency name: `Navigation.tsx`, `Footer.tsx`
- Services: `ServicesSection.tsx`
- Portfolio projects: `PortfolioSection.tsx`
- Contact info: `ContactSection.tsx`

### Animations
Custom animations are defined in `globals.css`:
- `fadeIn` - Fade in from opacity 0
- `slideInUp` - Slide up from below
- `slideInLeft` - Slide from left
- `slideInRight` - Slide from right


### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Vercel automatically deploys on push

## 🔧 Configuration

### Next.js Config (`next.config.js`)
- Image optimization enabled
- Remote image patterns configured for Unsplash

### Tailwind Config (`tailwind.config.js`)
- Custom color palette
- Animation definitions
- Backdrop blur utilities
- Purple color extended palette

### TypeScript (`tsconfig.json`)
- Strict type checking enabled
- Path alias: `@/*` for imports
- React 18 JSX support

## ✅ Form Validation

The contact form includes:
- **Name validation** - Cannot be empty
- **Email validation** - Valid email format required
- **Message validation** - Minimum 10 characters
- **Error handling** - Clear error messages
- **Success feedback** - Displays success message for 5 seconds

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

Key responsive features:
- Hamburger menu on mobile
- Stacked layout on mobile
- Grid adaptation based on screen size
- Touch-friendly button sizing

## ⚡ Performance

- Next.js server-side rendering (SSR)
- Image optimization with next/Image
- Code splitting by route
- CSS minification with Tailwind
- Automatic code generation
- Fast refresh for development

## 🌐 SEO

Implemented SEO best practices:
- Meta tags in layout
- Open Graph tags
- Twitter Card support
- Semantic HTML structure
- Descriptive alt text for images
- Mobile-friendly viewport

## 🚦 Quick Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 📈 Future Enhancements

Potential features to add:
- Dark mode toggle
- Blog section
- Team member profiles
- Client testimonials
- Pricing table
- API integration for form submission
- CMS integration
- Analytics tracking
- Newsletter subscription
- Live chat support
