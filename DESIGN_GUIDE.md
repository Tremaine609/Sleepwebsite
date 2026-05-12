# NBA 2K26 Elite Hub - Design System & Implementation Guide

## 🎨 Color Palette (CSS Variables)

### Primary Colors
- **--color-primary: #ffd700** (Gold) - Main accent color for buttons and highlights
- **--color-secondary: #ff2d2d** (Neon Red) - Secondary accent for important alerts
- **--color-accent: #00d4ff** (Cyan) - Additional accent color for interactive elements

### Background Colors
- **--bg-dark: #0f0f0f** (Main background)
- **--bg-card: #1a1a2e** (Card/container background)
- **--bg-hover: #252541** (Hover state background)
- **--bg-overlay: rgba(15, 15, 15, 0.8)** (Overlay transparency)

### Text Colors
- **--text-primary: #ffffff** (Main text)
- **--text-secondary: #e0e0e0** (Secondary text)
- **--text-muted: #999999** (Muted/disabled text)

### Status Colors
- **--color-success: #00d084** (Green - success states)
- **--color-warning: #ffb800** (Orange - warnings)
- **--color-danger: #ff2d2d** (Red - errors)
- **--color-info: #00d4ff** (Cyan - information)

## 📦 Using theme.css

### How to Include
Add this line to the `<head>` of any HTML file:
```html
<link rel="stylesheet" href="theme.css">
```

### Key Classes & Components

#### Cards
```html
<div class="card">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</div>
```
- Automatic hover effects
- Smooth shadows
- Built-in animations

#### Buttons
```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>
<button class="btn btn-danger">Delete</button>
```

#### Grid Layouts
```html
<div class="grid-2"><!-- 2-column responsive grid --></div>
<div class="grid-3"><!-- 3-column responsive grid --></div>
<div class="grid-4"><!-- 4-column responsive grid --></div>
```

#### Badges & Tiers
```html
<span class="badge">Normal Badge</span>
<span class="tier-s">S-Tier</span>
<span class="tier-a">A-Tier</span>
<span class="tier-b">B-Tier</span>
```

#### Stat Cards
```html
<div class="stat-card">
  <div class="stat-value">87</div>
  <div class="stat-label">Overall Rating</div>
</div>
```

## ✨ Animations

### Available Animation Classes
- **fade-in** - Fade in effect
- **slide-in-left** - Slide from left
- **slide-in-right** - Slide from right
- **pulse** - Pulsing animation
- **glow** - Glowing effect
- **float** - Floating animation

### Usage
```html
<div class="card fade-in">
  <h3>Animated Card</h3>
</div>
```

### Stagger Effect (Auto-applied to nth-children)
```html
<div class="grid-3">
  <div class="fade-in">1st item (0.1s delay)</div>
  <div class="fade-in">2nd item (0.2s delay)</div>
  <div class="fade-in">3rd item (0.3s delay)</div>
</div>
```

## 🎯 Transitions & Timing

All transitions use these standard durations:
- **--transition-fast: 0.2s ease** - Quick interactions
- **--transition-normal: 0.3s ease** - Standard animations
- **--transition-slow: 0.5s ease** - Entry animations

## 📱 Responsive Design

### Breakpoints
- **768px and below** - Tablet redesign
- **480px and below** - Mobile redesign

### Automatic Features
- Stacked navigation on mobile
- Full-width buttons on mobile
- Single-column grid layouts
- Adjusted font sizes
- Touch-friendly spacing

### Prefers Reduced Motion
Respects user's accessibility preferences for reduced animations

## 🎨 Customization

### Change Primary Color
Edit in theme.css:
```css
:root {
  --color-primary: #your-color;
}
```

### Add Custom Animations
Extend the animations in theme.css and add new keyframes

### Create New Button Variant
```css
.btn-custom {
  background: linear-gradient(135deg, #color1, #color2);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(r, g, b, 0.3);
}
```

## 🎮 Gaming Aesthetic Features

✅ **Dark theme** by default - Better for longer sessions  
✅ **Team-based color options** - Matches NBA branding  
✅ **Smooth hover effects** - Lift cards, glow buttons  
✅ **Gaming fonts** - Poppins for modern look  
✅ **Neon accents** - Gold and red for impact  
✅ **Shadow layering** - Professional depth  
✅ **Animated elements** - Cards float, buttons pulse  
✅ **Loading states** - Smooth transitions  

## 🚀 Performance Tips

1. **Use CSS variables** - Easier theme switching
2. **Leverage built-in classes** - Consistent styling
3. **Minimal custom CSS** - Override only what's needed
4. **Preload animations** - Set will-change on hover elements

## 🔧 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📋 Pages Updated

✅ index.html - Homepage with animations
✅ user-settings.html - User preferences
✅ settings.html - Game settings
✅ dribble_tutorial_2k26.html - Dribble guide

## 💡 Best Practices

1. **Always include theme.css first** - Other styles can override
2. **Use semantic HTML** - Better accessibility
3. **Keep custom CSS minimal** - Use theme classes
4. **Test on mobile** - Responsive design matters
5. **Respect user preferences** - prefers-reduced-motion, prefers-contrast
6. **Use accessibility classes** - :focus-visible for keyboard nav

## 🎨 Example Page Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title</title>
  <link rel="stylesheet" href="theme.css">
  <style>
    /* Minimal custom styles only */
  </style>
</head>
<body>
  <header>
    <h1>🏀 Page Title</h1>
    <p>Subtitle</p>
  </header>
  
  <nav>
    <a href="index.html">Home</a>
    <a href="page.html">Page</a>
  </nav>

  <main>
    <div class="hero fade-in">
      <h2>Hero Section</h2>
    </div>

    <div class="grid-3">
      <div class="card fade-in">
        <h3>Card 1</h3>
      </div>
      <div class="card fade-in">
        <h3>Card 2</h3>
      </div>
      <div class="card fade-in">
        <h3>Card 3</h3>
      </div>
    </div>
  </main>

  <footer class="footer">
    <p>© 2026 NBA 2K26 Elite Hub</p>
  </footer>

  <script src="settings.js"></script>
</body>
</html>
```

---

**Last Updated:** May 11, 2026  
**Design System Version:** 1.0  
**Font Family:** Poppins (Gaming Aesthetic)
