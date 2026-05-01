# 🎬 OTTFLIX PRO - Premium OTT Streaming Platform

A modern, production-ready streaming platform built with **React.js**, **Vite**, **Tailwind CSS**, and **React Router DOM**. Inspired by Netflix, Prime Video, and Disney+.

## ✨ Features

### Core Features
- ✅ **Modern Sticky Navbar** with smooth transitions
- ✅ **Hero Banner** with premium design and CTA buttons
- ✅ **Dynamic Movie Cards** with hover zoom effects
- ✅ **Search & Filter** functionality with live results
- ✅ **My Watchlist** with localStorage persistence
- ✅ **Continue Watching** section tracking
- ✅ **Profile Selection** system
- ✅ **Responsive Design** (Mobile, Tablet, Desktop)
- ✅ **Smooth Animations** and transitions throughout
- ✅ **Dark Premium Theme** with red accent colors

### Technical Features
- 🎯 **Clean Component Architecture**
- 📦 **Modular Code Structure**
- 🎨 **Tailwind CSS Styling**
- 🔄 **Client-side Routing**
- 💾 **localStorage Integration**
- 🎭 **Skeleton Loading States**
- 📱 **Mobile-First Responsive Design**

## 🏗️ Project Structure

```
ottflix-pro/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Premium sticky navigation
│   │   ├── HeroBanner.jsx      # Hero section with CTA
│   │   ├── MovieCard.jsx       # Movie card component
│   │   ├── SectionRow.jsx      # Horizontal scroll section
│   │   └── Footer.jsx          # Footer component
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Movies.jsx          # Browse movies page
│   │   ├── List.jsx            # My watchlist page
│   │   └── Profile.jsx         # Profile selection page
│   ├── data/
│   │   └── movies.js           # Mock movie data
│   ├── utils/
│   │   └── storage.js          # localStorage utilities
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/
│   └── favicon.svg
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project:**
```bash
cd ottflix-pro
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open in browser:**
```
http://localhost:5174 (or the port shown in terminal)
```

## 📖 Usage Guide

### 🏠 Home Page
- Premium hero banner with call-to-action buttons
- Featured sections: Trending Now, Popular Movies, New Releases, Continue Watching
- Horizontal scroll with smooth animations
- Movie cards with hover effects

### 🎬 Movies Page
- Search bar for live filtering
- Genre filter buttons
- Full movie grid with advanced filtering
- Search results counter
- Empty state with reset functionality

### ❤️ My List Page
- View all saved movies from watchlist
- Remove movies with trash button
- Empty state with prompt to explore
- Auto-syncs with localStorage

### 👤 Profile Page
- Profile selection cards
- Beautiful gradient backgrounds
- Smooth animation on profile switch
- Auto-redirects to home after selection

## 🎨 Design System

### Color Palette
- **Primary Background**: Black (#000000)
- **Secondary Background**: Dark Gray (#111111)
- **Accent Color**: Red (#DC2626)
- **Text Primary**: White (#FFFFFF)
- **Text Secondary**: Gray (#9CA3AF)

### Typography
- **Font**: Segoe UI, System Font Stack
- **Headings**: Bold (600-700 weight)
- **Body**: Regular (400 weight)

### Components
- **Cards**: Rounded corners (12-16px) with hover scale
- **Buttons**: Gradient backgrounds with smooth transitions
- **Navbar**: Sticky with glassmorphism effect
- **Animations**: Smooth 200-500ms transitions

## 💾 LocalStorage Features

### Watchlist Management
```javascript
// Add to watchlist
addToWatchlist(movie)

// Remove from watchlist
removeFromWatchlist(movieId)

// Get watchlist
getWatchlist()

// Check if in watchlist
isInWatchlist(movieId)
```

### Continue Watching
```javascript
// Add to continue watching
addToContinueWatching(movie, progress)

// Get continue watching list
getContinueWatching()
```

### Profile Management
```javascript
// Get current profile
getCurrentProfile()

// Set current profile
setCurrentProfile(profile)
```

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^19.2.5",
    "react-dom": "^19.2.5",
    "react-router-dom": "^7.14.2",
    "react-icons": "^5.6.0",
    "react-toastify": "^11.1.0",
    "axios": "^1.15.2"
  },
  "devDependencies": {
    "vite": "^8.0.10",
    "tailwindcss": "^4.2.4",
    "@tailwindcss/postcss": "^4.2.4",
    "@vitejs/plugin-react": "^6.0.1"
  }
}
```

## 🎯 Key Components Explained

### Navbar Component
- Fixed positioning with gradient backdrop
- Responsive mobile menu
- Links to all main pages
- Smooth animations

### MovieCard Component
- Image with lazy loading support
- Hover zoom effect
- Add/remove watchlist button
- Rating and genre display
- "Watch Now" button on hover

### HeroBanner Component
- Full-screen background image
- Gradient overlay for text readability
- Call-to-action buttons
- Stats display (Movies count, Rating, Quality)
- Smooth scroll indicator

### SectionRow Component
- Horizontal scrolling with navigation arrows
- Smooth scroll behavior
- Loading skeleton states
- Responsive grid layout

## 🔧 Built-in Features

### Search & Filter
- Real-time movie search
- Genre-based filtering
- Combined filter logic
- Result counter

### Responsive Design
- Mobile: 2-column grid
- Tablet: 3-column grid
- Desktop: 4-column grid
- Adaptive spacing and typography

### Performance
- Lazy component loading
- Optimized re-renders with useMemo
- Smooth animations with CSS transitions
- Efficient localStorage usage

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 👁️ Preview Production Build

```bash
npm run preview
```

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically try the next available port (5174, 5175, etc.).

### localStorage Not Working
- Ensure cookies/storage are enabled in your browser
- Check browser console for any warnings
- Clear localStorage and refresh: `localStorage.clear()`

### Styles Not Loading
- Clear node_modules: `rm -rf node_modules && npm install`
- Restart dev server: `npm run dev`
- Check Tailwind config is properly set up

## 📱 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Latest versions

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

## 📝 Code Quality

- ✅ Clean, readable code
- ✅ Proper component separation
- ✅ Consistent naming conventions
- ✅ No console errors or warnings
- ✅ Optimized performance
- ✅ Mobile-first approach

## 🎁 Bonus Features Implemented

- ✅ **Glassmorphism Navbar** with backdrop blur
- ✅ **Skeleton Loading States** for better UX
- ✅ **Smooth Animations** throughout the app
- ✅ **Profile Management** with persistence
- ✅ **Continue Watching** tracking
- ✅ **Advanced Search** with genre filtering
- ✅ **Responsive Images** from Unsplash
- ✅ **Beautiful UI/UX** with premium feel

## 📄 License

This project is open source and available for educational and commercial use.

## 🙏 Credits

- **Icons**: React Icons
- **Images**: Unsplash
- **Styling**: Tailwind CSS
- **Framework**: React + Vite

---

**Made with ❤️ for streaming enthusiasts**

**Version**: 1.0.0  
**Last Updated**: April 28, 2024This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
