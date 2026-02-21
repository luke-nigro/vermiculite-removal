# 🎨 Dudley Services - Tailwind & CSS Configuration

## Tailwind Configuration

**File:** `tailwind.config.ts`

### Custom Color System

```typescript
colors: {
  navy: {        // Deep Navy Blue - Primary
    50: "#f7f9fc"    (lightest)
    900: "#1a2540"   (primary dark)
    950: "#0f1725"   (darkest)
  },
  safety: {      // Safety Orange - Accent
    50: "#fff7ed"
    600: "#d4710f"
    500: "#f88914"   (primary orange)
    900: "#6a3503"
  },
  industrial: {  // Industrial Green - Secondary
    600: "#16a34a"
    700: "#15803d"   (primary green)
    900: "#145231"
  }
}
```

### Extended Theme Features

```typescript
// Custom font families
fontFamily: {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  serif: ["var(--font-serif)", "system-ui", "serif"]
}

// Custom animations
animation: {
  fadeIn: "fadeIn 0.5s ease-in",
  slideUp: "slideUp 0.5s ease-out",
  slideDown: "slideDown 0.3s ease-out",
  bounce: "bounce 1s infinite",
  pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
}

// Enhanced shadows
boxShadow: {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  elevation: "0 12px 24px rgba(26, 37, 64, 0.15)"
}
```

## Global Styles

**File:** `app/globals.css`

### Google Fonts Import
```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Montserrat:wght@600;700;800&display=swap");
```

### CSS Custom Properties
```css
:root {
  --background: #ffffff;
  --foreground: #1a2540;
  --accent-orange: #f9951f;
  --accent-green: #145231;
  --navy-dark: #1a2540;
}
```

### Typography

#### Headings
```css
h1 {
  font-size: 3rem;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

h2 {
  font-size: 2.25rem;
  letter-spacing: -0.015em;
}

h3 {
  font-size: 1.5rem;
  letter-spacing: -0.01em;
}
```

#### Body
```css
body {
  font-family: "Inter", system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #1a2540;
}
```

### Interactive Elements
```css
a, button, [role="button"] {
  transition: all 0.3s ease-in-out;
}

:focus-visible {
  outline: 2px solid #f9951f;
  outline-offset: 2px;
}
```

### Custom Scrollbar
```css
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
```

## Utility Classes

### Spacing Scale
```
px-4  = 1rem (16px)
py-2  = 0.5rem (8px)
gap-6 = 1.5rem (24px)
```

### Responsive Prefixes
```
sm:   640px and up
md:   768px and up
lg:   1024px and up
xl:   1280px and up
2xl:  1536px and up
```

### Examples
```tsx
// Mobile first - stack vertically
// Tablet - 2 columns
// Desktop - 4 columns
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

// Large padding on mobile, smaller on desktop
<div className="px-4 md:px-8 lg:px-12">

// Hide on mobile, show on desktop
<div className="hidden md:block">
```

## Color Utility Usage

### Background Colors
```tsx
// Navy backgrounds
bg-navy-900     // Deep navy
bg-navy-50      // Light navy tint

// Orange backgrounds
bg-safety-500   // Orange
bg-safety-100   // Light orange

// Green backgrounds
bg-industrial-700   // Green
bg-industrial-100   // Light green
```

### Text Colors
```tsx
// Navy text
text-navy-900   // Dark navy
text-navy-600   // Medium navy

// Orange text
text-safety-600 // Dark orange
text-safety-500 // Bright orange

// Green text
text-industrial-700 // Dark green
text-industrial-600 // Green
```

### Border Colors
```tsx
// Navy borders
border-navy-200
border-navy-900

// Orange borders
border-safety-500

// Green borders
border-industrial-600
```

### Gradient Backgrounds
```tsx
// Navy to Navy
from-navy-900 to-navy-800

// Orange to Orange
from-safety-500 to-safety-600

// Green to Green
from-industrial-600 to-industrial-700

// Navy to Transparent
from-navy-900 to-transparent
```

## Component-Specific Styles

### Navigation
```tsx
// Sticky positioning
sticky top-0 z-50

// Smooth transitions
transition-all duration-300

// Shadow on scroll
shadow-md hover:shadow-lg
```

### Buttons
```tsx
// Primary button
px-8 py-3.5 
bg-gradient-to-r from-safety-500 to-safety-600
text-white font-semibold
rounded-lg
shadow-lg hover:shadow-xl
transition-all duration-200

// Secondary button
px-8 py-3.5
border-2 border-navy-900
text-navy-900
rounded-lg
hover:bg-navy-50
transition-colors duration-200
```

### Form Inputs
```tsx
// Input field
w-full px-4 py-2.5
border border-gray-300
rounded-lg
focus:outline-none
focus:ring-2 focus:ring-safety-500
focus:border-transparent
transition-all
```

### Cards
```tsx
// Default card
bg-white
rounded-xl
p-6 md:p-8
shadow-md
hover:shadow-lg
transition-shadow
```

### Section Spacing
```tsx
// Standard section
py-24 bg-gray-50

// Content container
max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
```

## Animation Utilities

### Framer Motion Integration
```tsx
// Fade in animation
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.6 }}

// Slide up animation
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}

// Hover effects
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Staggered animations
variants={{
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}}
```

## Responsive Design Patterns

### Grid Layouts
```tsx
// 1 column on mobile, 2 on tablet, 4 on desktop
grid md:grid-cols-2 lg:grid-cols-4

// Flexible grid
grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
```

### Flex Layouts
```tsx
// Row on desktop, column on mobile
flex flex-col md:flex-row

// Center vertically and horizontally
flex items-center justify-center
```

### Visibility
```tsx
// Hide on mobile, show on desktop
hidden md:block

// Show on mobile, hide on desktop
md:hidden

// Responsive text sizes
text-lg md:text-2xl lg:text-4xl
```

## Accessibility Classes

### Screen Reader Only
```tsx
// Text visible to screen readers only
sr-only

// Use for skip links, labels, etc.
```

### Focus Management
```tsx
// Focus ring (replaces default outline)
focus-visible:ring-2
focus-visible:ring-offset-2
focus-visible:ring-safety-500

// Focus within
focus-within:ring-2
```

## Dark Mode (Optional)

To add dark mode, use Tailwind's dark: prefix:

```tsx
dark:bg-navy-900
dark:text-white
dark:border-gray-700
```

Enable in `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    // ... existing config
  }
}
```

## Customization Guide

### Change Primary Color
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    50: "#...",
    500: "#...",
    900: "#...",
  }
}
```

Then update imports in components.

### Add Custom Font
```typescript
fontFamily: {
  custom: ['Your Font', 'sans-serif']
}
```

### Add Custom Animation
```typescript
animation: {
  myAnimation: 'myAnimation 1s ease-in-out'
},
keyframes: {
  myAnimation: {
    '0%': { transform: 'scale(0)' },
    '100%': { transform: 'scale(1)' }
  }
}
```

## Performance Tips

1. **Use Tailwind classes** instead of custom CSS
2. **Avoid arbitrary values** when possible
3. **Leverage responsive prefixes** instead of media query CSS
4. **Group related utilities** for readability
5. **Use Tailwind's @apply** for repeated patterns

## Browser Compatibility

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Tools & Resources

- **Tailwind CSS**: https://tailwindcss.com
- **Color Generator**: https://www.tailwindshades.com
- **Component Library**: https://headlessui.com
- **Icons**: https://lucide.dev

---

This CSS and Tailwind configuration provides:
✅ Professional color palette
✅ Consistent spacing
✅ Smooth animations
✅ Responsive design
✅ Accessibility support
✅ Performance optimization
