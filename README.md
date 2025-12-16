# NEXT Youth Ministry Website

A modern, responsive website for NEXT Youth Ministry built with React and Vite.

## Features

- Modern React 18 with Hooks
- React Router for client-side routing
- Vite for fast development and optimized builds
- Component-based architecture for maintainability
- Responsive design
- Reusable components (Header, Footer, Event Cards, etc.)

## Project Structure

```
NEXT/
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── VideoHero.jsx
│   │   ├── EventCard.jsx
│   │   ├── EventsCarousel.jsx
│   │   ├── MeetingBanner.jsx
│   │   └── PageHero.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Events.jsx
│   │   ├── Connect.jsx
│   │   └── Service.jsx
│   ├── styles/            # Component-specific styles
│   ├── App.jsx            # Main App component with routing
│   └── main.jsx           # Entry point
├── public/                # Static assets (images, videos)
├── index-react.html       # HTML template for React app
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration

## Original HTML Files

The original HTML files are preserved:
- index.html
- about.html
- events.html
- connect.html
- service.html

These have been standardized with consistent headers and navigation.
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The site will open at `http://localhost:3000`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Benefits of React/JSX Structure

### 1. **Component Reusability**
- Header and Footer components are used across all pages
- Event cards can be easily reused with different data
- Consistent UI elements throughout the site

### 2. **Easier Maintenance**
- Update header navigation in one place (Header.jsx) instead of 5 HTML files
- Change footer information once, applies everywhere
- Centralized styling and behavior

### 3. **Better Performance**
- Single Page Application (SPA) - faster page transitions
- Code splitting for optimized loading
- Vite's hot module replacement for instant updates during development

### 4. **Scalability**
- Easy to add new pages or components
- Simple to integrate state management if needed
- Can add animations, lazy loading, and other optimizations

### 5. **Modern Development**
- ES6+ features and JSX syntax
- Built-in linting and error checking
- Better development experience with hot reloading

## Migration Path

You can run both versions side-by-side:
- **Legacy HTML**: Original HTML files work as before
- **React Version**: Access through Vite dev server

To fully switch to React, replace the `index.html` with `index-react.html` after building.

## Next Steps

Consider adding:
- [ ] State management (Context API or Redux)
- [ ] Form handling for contact/signup
- [ ] Image optimization
- [ ] SEO optimization with React Helmet
- [ ] Analytics integration
- [ ] Content Management System (CMS) integration
- [ ] Animation libraries (Framer Motion, React Spring)
- [ ] Testing (Jest, React Testing Library)

## Support

Questions? Email us at next@church.org

---

Built with React + Vite
