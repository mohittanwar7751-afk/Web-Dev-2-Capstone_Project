# 🎨 Advanced CSS Classes Reference - OTTFLIX PRO

## Quick Access Classes

### Animation Classes

```
.animate-in           → Fade in up (0.6s)
.fade-in             → Fade in up (0.6s)
.fade-in-delay-1     → Fade in with 0.1s delay
.fade-in-delay-2     → Fade in with 0.2s delay
.fade-in-delay-3     → Fade in with 0.3s delay
.slide-in-from-left  → Slide in from left (0.6s)
.slide-in-from-right → Slide in from right (0.6s)
.slide-in-from-top-2 → Slide in from top (0.4s)
.zoom-in             → Zoom with fade (0.6s)
.bounce-in           → Bouncy entrance (0.6s)
.float               → Floating up/down (3s infinite)
.pulse-glow          → Red pulsing glow (2s infinite)
.spinner             → 360° rotation (1s infinite)
```

### Hover Effects

```
.hover-lift          → Move up + shadow on hover
.hover-glow          → Red glow + brightness on hover
.hover-scale         → Scale to 1.05 on hover
.hover-scale-lg      → Scale to 1.1 on hover
.hover-shine         → Light sweep effect on hover
```

### Glass Effects (Glassmorphism)

```
.glass               → Standard frosted glass
.glass-dark          → Dark frosted glass (more opaque)
.glass-light         → Light frosted glass (less opaque)
```

### Text Effects

```
.gradient-text           → Animated gradient text (red-yellow)
.gradient-text-primary   → Static red gradient text
.text-glow              → Red text glow
.text-shadow            → Subtle text shadow
.text-shadow-lg         → Large text shadow
```

### Background Effects

```
.bg-gradient-dark        → Dark gradient background
.bg-gradient-primary     → Red-tinted gradient
.bg-gradient-secondary   → Dark gradient
.bg-clip-text            → Enable text gradient
```

### Border Effects

```
.border-glow             → Red glowing border (inset + outer)
.border-gradient         → Gradient border
```

### Button Classes

```
.btn-primary             → Red gradient button (recommended)
.btn-secondary           → Dark transparent button
```

### Card Classes

```
.card                    → Hover lift card with border
.card-elevated           → Elevated card with gradient
```

### Scrollbar

```
.scrollbar-hide          → Hide scrollbar
```

### Skeleton (Loading)

```
.skeleton                → Shimmer loading animation
```

---

## CSS Variables

### Colors
```css
--primary: #dc2626;           /* Main red */
--primary-dark: #991b1b;      /* Dark red */
--primary-light: #ef4444;     /* Light red */
--secondary: #1f2937;         /* Dark gray */
--accent: #fbbf24;            /* Yellow */
--dark: #0f0f0f;              /* Very dark */
--light: #f3f4f6;             /* Light gray */
```

### Gradients
```css
--gradient-primary: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
--gradient-dark: linear-gradient(135deg, #1f2937 0%, #111827 100%);
--gradient-glow: linear-gradient(135deg, rgba(220, 38, 38, 0.3) 0%, rgba(153, 27, 27, 0.1) 100%);
```

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
--shadow-glow: 0 0 30px rgba(220, 38, 38, 0.4);
```

### Transitions
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
```

---

## Component Examples

### Hero Section Example
```jsx
<div className="relative h-screen bg-gradient-dark overflow-hidden">
  {/* Blur background */}
  <div className="absolute inset-0 opacity-20" />
  
  {/* Content */}
  <div className="relative z-10">
    <h1 className="gradient-text text-8xl slide-in-from-left">
      Welcome to OTTFLIX PRO
    </h1>
    
    <p className="text-gray-300 text-xl slide-in-from-left">
      Stream unlimited movies
    </p>
    
    {/* Button */}
    <button className="btn-primary hover-scale hover-glow">
      Start Watching
    </button>
  </div>
</div>
```

### Movie Card Example
```jsx
<div className="group card h-80 animate-in hover-lift">
  <img 
    src={movie.poster} 
    className="w-full h-full object-cover hover-scale-lg"
  />
  <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100">
    <h3 className="gradient-text text-2xl">{movie.title}</h3>
    <button className="btn-primary">Watch Now</button>
  </div>
</div>
```

### Badge Example
```jsx
<span className="glass border-glow pulse-glow px-4 py-2 rounded-full animate-in">
  🎬 New Release
</span>
```

### Input Field Example
```jsx
<input 
  type="text"
  className="glass-dark border border-white/10 text-white px-4 py-2 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/50"
/>
```

---

## Stacking Classes (Combining Effects)

### Premium Card Effect
```html
<div class="card hover-lift glass border-glow">
  Content
</div>
```

### Animated Button
```html
<button class="btn-primary hover-scale hover-glow hover-shine">
  Click Me
</button>
```

### Gradient Title with Glow
```html
<h1 class="gradient-text text-glow text-shadow-lg">
  OTTFLIX PRO
</h1>
```

### Animated Badge
```html
<span class="glass border-glow pulse-glow animate-in fade-in-delay-1">
  Premium
</span>
```

---

## Responsive Breakpoints

All animations and effects are responsive:
- **Mobile**: Smaller shadows, faster animations
- **Tablet**: Medium effects
- **Desktop**: Full effects with larger transforms

Breakpoint: `768px` (md)

---

## Animation Timings

| Class | Duration | Easing |
|-------|----------|--------|
| `fade-in` | 0.6s | ease-out |
| `slide-in-from-left` | 0.6s | ease-out |
| `zoom-in` | 0.6s | ease-out |
| `bounce-in` | 0.6s | cubic-bezier |
| `float` | 3s | ease-in-out |
| `pulse-glow` | 2s | ease-in-out |
| `spinner` | 1s | linear |

---

## Performance Tips

1. **Use will-change sparingly**
   ```css
   .animate-element {
     will-change: transform;
   }
   ```

2. **Prefer transform over position**
   ```css
   /* ❌ Slow */
   .item:hover { top: -10px; }
   
   /* ✅ Fast */
   .item:hover { transform: translateY(-10px); }
   ```

3. **Use GPU acceleration**
   ```css
   transform: translateZ(0);
   backface-visibility: hidden;
   ```

---

## Browser Compatibility

✅ **Modern Browsers**
- Chrome 88+
- Firefox 87+
- Safari 14+
- Edge 88+

⚠️ **Note**: Always include `-webkit-` prefixes for:
- backdrop-filter
- background-clip: text

---

## Color Palette Quick Reference

| Name | Hex | RGB |
|------|-----|-----|
| Primary Red | #dc2626 | rgb(220, 38, 38) |
| Dark Red | #991b1b | rgb(153, 27, 27) |
| Light Red | #ef4444 | rgb(239, 68, 68) |
| Yellow | #fbbf24 | rgb(251, 191, 36) |
| Dark Gray | #1f2937 | rgb(31, 41, 55) |
| Medium Gray | #374151 | rgb(55, 65, 81) |
| Light Gray | #d1d5db | rgb(209, 213, 219) |
| Black | #0f0f0f | rgb(15, 15, 15) |

---

## Usage in Components

### Navbar
```jsx
<nav className="glass fixed top-0">
  <a href="/" className="gradient-text hover-shine">OTTFLIX</a>
  <input className="glass-dark" />
</nav>
```

### Hero Banner
```jsx
<div className="bg-gradient-dark slide-in-from-left">
  <h1 className="gradient-text text-8xl">Welcome</h1>
  <button className="btn-primary hover-glow">Start</button>
</div>
```

### Movie Cards
```jsx
<div className="card hover-lift animate-in">
  <img className="hover-scale" src={poster} />
  <button className="btn-primary">Watch</button>
</div>
```

### Footer
```jsx
<footer className="bg-gradient-secondary glass">
  <p className="text-gray-300 text-shadow">© 2026</p>
</footer>
```

---

## Advanced Techniques

### 1. Custom Animation Speed
```jsx
<div style={{ animationDuration: '2s' }} className="fade-in">
  Custom speed
</div>
```

### 2. Conditional Effects
```jsx
<button className={liked ? 'btn-primary pulse-glow' : 'btn-secondary'}>
  Like
</button>
```

### 3. Staggered Animations
```jsx
{movies.map((movie, i) => (
  <div key={movie.id} style={{ animationDelay: `${i * 0.1}s` }} className="fade-in">
    {movie.title}
  </div>
))}
```

### 4. Hover State Toggle
```jsx
<div className="group">
  <div className="opacity-100 group-hover:opacity-0">
    Initial state
  </div>
  <div className="opacity-0 group-hover:opacity-100">
    Hover state
  </div>
</div>
```

---

## Troubleshooting

**Classes not applying?**
- Check class name spelling
- Ensure Tailwind CSS is imported
- Verify PostCSS configuration

**Animations laggy?**
- Check browser performance
- Reduce animation complexity
- Use `will-change: transform`

**Safari compatibility issues?**
- Add `-webkit-` prefixes
- Test with WebKit browser

---

**Last Updated**: May 3, 2026
**Version**: 1.0
**Project**: OTTFLIX PRO
