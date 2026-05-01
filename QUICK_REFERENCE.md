# 🎯 OTTFLIX PRO - Quick Reference Guide

## 🚀 Get Started in 30 Seconds

### Start Development Server
```bash
cd /Users/mohittanwar/Documents/Web-Dev-2-CP_2/ottflix-pro
npm run dev
```

**Open**: http://localhost:5174

---

## 📱 App Navigation

| Page | Route | Features |
|------|-------|----------|
| **Home** | `/` | Hero banner, trending, popular, new releases, continue watching |
| **Movies** | `/movies` | Search, genre filter, 15 movies grid |
| **My List** | `/list` | Saved watchlist, remove movies, empty state |
| **Profile** | `/profile` | 4 profile cards, selection, persistence |

---

## 💡 Key Interactions

### 🎬 Add Movie to Watchlist
1. Hover over any movie card
2. Click the **"+"** button (top-right of card)
3. Button changes to **✓** (checkmark)
4. Movie saved in localStorage

### 📝 Search Movies
1. Go to **Movies** page
2. Type in search bar
3. Results filter in real-time
4. Use genre buttons to refine search

### 👤 Change Profile
1. Go to **Profile** page
2. Click any profile card
3. Auto-redirects to home
4. Profile persists in localStorage

### 🔖 View Watchlist
1. Go to **My List** page
2. See all saved movies
3. Click trash icon to remove
4. Changes sync with localStorage

---

## 🎨 Component Tree

```
App.jsx
├── Home Page
│   ├── Navbar
│   ├── HeroBanner
│   ├── SectionRow (Continue Watching)
│   ├── SectionRow (Trending Now)
│   ├── SectionRow (Popular Movies)
│   ├── SectionRow (New Releases)
│   │   └── MovieCard (×15)
│   └── Footer
├── Movies Page
│   ├── Navbar
│   ├── Search & Genre Filter
│   ├── MovieCard Grid (×15)
│   └── Footer
├── List Page
│   ├── Navbar
│   ├── Watchlist Grid
│   │   └── MovieCard (+ delete button)
│   └── Footer
└── Profile Page
    ├── Navbar
    ├── Profile Selection Grid (×4)
    └── Footer
```

---

## 🔌 File Functions

### **components/Navbar.jsx**
```javascript
// Sticky navigation with desktop & mobile menus
// Features: Gradient logo, responsive menu, hover effects
```

### **components/HeroBanner.jsx**
```javascript
// Full-screen hero with background image
// Features: Gradient overlay, CTA buttons, stats, scroll indicator
```

### **components/MovieCard.jsx**
```javascript
// Reusable movie card component
// Features: Hover zoom, watchlist button, rating display
```

### **components/SectionRow.jsx**
```javascript
// Horizontal scroll section with navigation
// Features: Smooth scroll, arrows, loading skeleton
```

### **pages/Home.jsx**
```javascript
// Landing page with multiple sections
// Features: Hero banner, 4 sections with 15 movies, continue watching
```

### **pages/Movies.jsx**
```javascript
// Browse & search movies page
// Features: Search bar, genre filter, responsive grid
```

### **pages/List.jsx**
```javascript
// Watchlist management page
// Features: Saved movies grid, delete button, empty state
```

### **pages/Profile.jsx**
```javascript
// Profile selection page
// Features: 4 profile cards, emojis, smooth selection
```

### **utils/storage.js**
```javascript
// localStorage utilities
getWatchlist()               // Get saved watchlist
addToWatchlist(movie)        // Add movie to list
removeFromWatchlist(movieId) // Remove from list
isInWatchlist(movieId)       // Check if in list
getContinueWatching()        // Get watch history
addToContinueWatching(movie) // Add to history
getCurrentProfile()          // Get selected profile
setCurrentProfile(profile)   // Save profile
```

### **data/movies.js**
```javascript
// 15 movies with metadata
moviesData        // All movies array
trendingNow       // First 6 movies
popularMovies     // Next 6 movies
newReleases       // Last 3 movies
profiles          // 4 profile cards
```

---

## 🎯 useStates & Hooks Used

### Home Page
```javascript
const [continueWatching, setContinueWatching] = useState([])
const [isLoading, setIsLoading] = useState(true)
```

### Movies Page
```javascript
const [searchQuery, setSearchQuery] = useState("")
const [selectedGenre, setSelectedGenre] = useState("All")
const [filteredMovies] = useMemo(() => {...}, [searchQuery, selectedGenre])
```

### List Page
```javascript
const [watchlist, setWatchlist] = useState([])
const [isLoading, setIsLoading] = useState(true)
```

### Profile Page
```javascript
const [selectedProfile, setSelectedProfile] = useState(null)
```

### MovieCard Component
```javascript
const [isInList, setIsInList] = useState(false)
```

### Navbar Component
```javascript
const [isOpen, setIsOpen] = useState(false)
```

---

## 🌈 Tailwind Classes Used

### **Spacing**
- `p-4`, `px-6`, `py-3` - Padding
- `m-4`, `mb-6`, `mt-8` - Margin
- `gap-4`, `space-x-6` - Gaps

### **Colors**
- `bg-black`, `bg-red-600` - Backgrounds
- `text-white`, `text-gray-300` - Text colors
- `border-gray-800` - Borders

### **Layout**
- `grid`, `flex`, `flex-col` - Layouts
- `max-w-7xl`, `w-full` - Widths
- `h-screen`, `min-h-screen` - Heights

### **Responsive**
- `sm:`, `md:`, `lg:` - Breakpoints
- `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4` - Responsive grid

### **Effects**
- `hover:`, `group-hover:` - Hover states
- `transition-all`, `duration-300` - Animations
- `scale-110`, `opacity-0` - Transforms

### **Other**
- `rounded-xl` - Border radius
- `fixed`, `absolute`, `relative` - Positioning
- `z-50` - Stacking order

---

## 📊 Data Structure

### Movie Object
```javascript
{
  id: 1,
  title: "Inception",
  genre: "Sci-Fi, Thriller",
  rating: 8.8,
  image: "https://...",
  poster: "https://...",
  description: "A skilled thief infiltrates...",
  year: 2010,
  duration: "2h 28m"
}
```

### Profile Object
```javascript
{
  id: 1,
  name: "Mohit",
  avatar: "🧑‍💻",
  color: "from-red-500 to-pink-500"
}
```

---

## ⚡ Performance Tips

1. **Lazy Load Images** - Using Unsplash CDN with parameters
2. **Memoize Filters** - useMemo for search results
3. **Debounce Search** - Built into state
4. **Limit Continue Watching** - Max 10 items stored
5. **Smooth Scrolling** - CSS transition 200-500ms
6. **Skeleton Loading** - Show while fetching
7. **Event Delegation** - On scroll containers
8. **CSS Animations** - Using GPU acceleration

---

## 🔐 localStorage Keys

```
ottflix_watchlist
├── Array of movie objects
└── Max size: ~100KB (browser limit)

ottflix_continue_watching
├── Array with progress tracking
└── Max items: 10 (auto-limit)

ottflix_current_profile
├── Current profile object
└── Size: ~200 bytes
```

---

## 🐛 Common Issues & Fixes

### Issue: Styles not loading
```bash
# Solution:
rm -rf node_modules
npm install
npm run dev
```

### Issue: Port 5173 in use
```
# Solution: Automatically uses next port (5174, 5175, etc.)
# No action needed!
```

### Issue: Movies not showing
```bash
# Check:
1. console.log(moviesData) in browser console
2. Verify data/movies.js imports correctly
3. Check network tab for image loads
```

### Issue: localStorage not working
```bash
# Check:
1. localStorage.getItem('ottflix_watchlist')
2. Verify in DevTools > Application > localStorage
3. Clear: localStorage.clear()
```

---

## 🎬 Sample Workflows

### Workflow 1: Add Movie to Watchlist
```
Home → Hover Movie → Click + → Go to /list → See saved movie
```

### Workflow 2: Search & Filter
```
/movies → Type "Matrix" → Select "Sci-Fi" → See filtered results
```

### Workflow 3: Profile Switching
```
/profile → Click Profile Card → Auto-redirect to / → See profile name
```

### Workflow 4: Continue Watching
```
Home → Click Movie → addToContinueWatching(movie) → See in Continue Watching section
```

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **React Router**: https://reactrouter.com
- **React Icons**: https://react-icons.github.io/react-icons
- **Vite**: https://vitejs.dev

---

## 🎉 Ready to Explore?

1. ✅ Start dev server: `npm run dev`
2. ✅ Open: http://localhost:5174
3. ✅ Try all pages and features
4. ✅ Check localStorage in DevTools
5. ✅ Enjoy the premium OTT experience!

---

**Happy Coding!** 🚀
