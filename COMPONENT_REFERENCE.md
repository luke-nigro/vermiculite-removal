# 🔍 COMPONENT REFERENCE GUIDE

## Navigation Component

**File:** `components/layout/Navigation.tsx`
**Type:** Client Component (`"use client"`)

### Features
- Sticky positioning with scroll detection
- Auto-hide/show based on scroll position
- Mobile hamburger menu with animations
- Responsive logo
- CTA button on desktop and mobile

### Props
None - Global component

### Usage
```tsx
import Navigation from "@/components/layout/Navigation";

// Used in layout.tsx - wraps entire app
```

### Customization
```typescript
// Update navigation items
const navItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  // Add or remove items here
];

// Update phone number and links
<a href="tel:(617) 555-0123">
```

---

## Hero Section Component

**File:** `components/sections/Hero.tsx`
**Type:** Client Component

### Features
- Animated container with staggered children
- Hero image placeholder area
- Key benefits with icons
- Trust indicators
- Dual CTA buttons
- Framer Motion animations

### Props
None

### Usage
```tsx
import Hero from "@/components/sections/Hero";

<Hero />
```

### Key Content
- USP Text: "Expert Vermiculite & Asbestos Removal since 1987"
- Benefits: 3 items with icons
- Trust Stats: 5000+ homes, 100% satisfaction, 24/7 support
- CTAs: "Get Free Estimate" (primary) and "Learn More" (secondary)

---

## BEST System Component

**File:** `components/sections/BestSystem.tsx`
**Type:** Client Component

### Features
- 4-feature grid with icons
- 4-step process timeline
- Callout box with key benefits
- Hover effects on cards
- Staggered animations

### Props
None

### Content Arrays
```typescript
features: [
  { icon, title, description, color }
]

process: [
  { number, title, description }
]
```

### Customization
Update feature descriptions or add new features by modifying the `features` array.

---

## Mass Save Component

**File:** `components/sections/MassSave.tsx`
**Type:** Client Component

### Features
- 4 benefit cards
- Eligibility checklist
- 5-step process with numbered circles
- Callout box for equity communities
- Full-width CTA button

### Props
None

### Content
- **Benefits:** 4 cards with icons and descriptions
- **Eligibility:** 4 bullet points
- **Process:** 5 numbered steps

### Key Information
- Turnkey Solutions
- No Upfront Costs
- Equity Community Priority
- Mass Save Certified

---

## Trust Center Component

**File:** `components/sections/TrustCenter.tsx`
**Type:** Client Component

### Features
- 3-column trust items
- Certification badge grid
- Detailed explanations
- Icon highlighting
- Responsive layout

### Props
None

### Content
**Trust Items:**
1. ZAI Trust Claim Process
2. Barium Testing & Verification
3. Full Documentation

**Details:** 3 points per item

---

## Testimonials Component

**File:** `components/sections/Testimonials.tsx`
**Type:** Client Component

### Features
- 6 testimonial cards
- 5-star ratings
- Gradient avatar backgrounds
- Stats banner
- Responsive grid

### Props
None

### Content Structure
```typescript
{
  name: "Customer Name",
  location: "City, MA",
  text: "Testimonial text...",
  rating: 5,
  initials: "CN"
}
```

### Customization
Update the `reviews` array with real customer testimonials.

---

## FAQ Component

**File:** `components/sections/FAQ.tsx`
**Type:** Client Component

### Features
- 10 accordion items
- Smooth expand/collapse
- ChevronDown icon animation
- One open by default
- Fully responsive

### Props
None

### Content Structure
```typescript
{
  question: "Question text?",
  answer: "Answer text..."
}
```

### Customization
Add, remove, or update questions in the `faqs` array.

---

## Contact Form Component

**File:** `components/forms/ContactForm.tsx`
**Type:** Client Component

### Features
- React Hook Form integration
- Zod validation schema
- 7 form fields
- Real-time error messages
- Success state animation
- Two-column layout

### Props
None

### Form Fields
1. First Name (2-50 chars)
2. Last Name (2-50 chars)
3. Email (valid format)
4. Phone (10+ digits)
5. Address (5-100 chars)
6. City, State, ZIP
7. Estimate Type (dropdown)
8. Message (10-500 chars)
9. Terms checkbox

### Validation Schema (Zod)
```typescript
const contactFormSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().email(),
  phone: z.string().regex(/^\d+$/),
  address: z.string().min(5).max(100),
  city: z.string().min(2).max(50),
  state: z.string().length(2),
  zip: z.string().regex(/^\d{5}(-\d{4})?$/),
  estimateType: z.enum(["vermiculite", "asbestos", "both", "uncertain"]),
  message: z.string().min(10).max(500),
  agreeToTerms: z.boolean().refine(val => val)
});
```

### Usage
```tsx
const onSubmit = async (data: ContactFormData) => {
  // Handle form submission
  // Connect to email service, database, etc.
};
```

---

## Footer Component

**File:** `components/layout/Footer.tsx`
**Type:** Client Component

### Features
- Company branding
- 3 link groups
- Contact information
- Certifications
- Social media links
- Copyright banner

### Props
None

### Sections
1. **Brand:** Logo, description
2. **Links:** 3 groups (Company, Resources, Legal)
3. **Contact:** Phone, email, location
4. **Social:** Facebook, Twitter, LinkedIn
5. **Legal:** Disclaimer

### Customization
```typescript
// Update contact info
href="tel:+1234567890"
href="mailto:your@email.com"

// Update social links
href="https://facebook.com/yourpage"

// Add/remove link groups
footerLinks array
```

---

## Root Layout

**File:** `app/layout.tsx`
**Type:** Server Component

### Features
- Global metadata
- SEO configuration
- Font imports
- Navigation wrapper
- Footer wrapper

### Content
```typescript
export const metadata: Metadata = {
  title: "Expert Vermiculite & Asbestos Removal | Dudley Services",
  description: "...",
  keywords: "...",
  viewport: "width=device-width, initial-scale=1.0"
}
```

### Usage
Wraps entire application - no customization needed unless changing global meta.

---

## Home Page

**File:** `app/page.tsx`
**Type:** Server Component

### Content
```tsx
import Hero from "@/components/sections/Hero";
import BestSystem from "@/components/sections/BestSystem";
import MassSave from "@/components/sections/MassSave";
import TrustCenter from "@/components/sections/TrustCenter";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ContactForm from "@/components/forms/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <BestSystem />
      <MassSave />
      <TrustCenter />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </>
  );
}
```

### Customization
- Reorder sections by moving imports
- Hide sections by not importing
- Add new sections by creating components

---

## Component Import Pattern

```typescript
// Server component (default)
import MyComponent from "@/components/path/MyComponent";

// Client component (uses "use client" directive)
import MyComponent from "@/components/path/MyComponent";
// File starts with: "use client"

// Using components
<MyComponent />
<MyComponent prop="value" />
```

---

## Styling Pattern

All components use:
- **Tailwind CSS classes** for styling
- **CSS variables** for colors (`var(--accent-orange)`, etc.)
- **Framer Motion** for animations
- **Lucide icons** from lucide-react

---

## Common Patterns

### Animated Container
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

### Icon with Text
```tsx
<div className="flex items-center gap-2">
  <IconComponent size={20} className="text-safety-600" />
  <span>Text</span>
</div>
```

### Button
```tsx
<motion.a
  href="#contact"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-8 py-3 bg-safety-500 text-white rounded-lg"
>
  Button Text
</motion.a>
```

### Card
```tsx
<motion.div
  whileHover={{ translateY: -8 }}
  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg"
>
  Card Content
</motion.div>
```

---

## File Structure Summary

```
components/
├── layout/
│   ├── Navigation.tsx (Main nav)
│   └── Footer.tsx (Footer)
├── sections/
│   ├── Hero.tsx (Main hero)
│   ├── BestSystem.tsx (Technology)
│   ├── MassSave.tsx (Financing)
│   ├── TrustCenter.tsx (Trust)
│   ├── Testimonials.tsx (Reviews)
│   └── FAQ.tsx (Questions)
└── forms/
    └── ContactForm.tsx (Contact)

app/
├── layout.tsx (Root layout)
├── page.tsx (Home page)
└── globals.css (Global styles)
```

---

## Quick Start for Modifications

1. **Update Content**
   - Edit text in component JSX
   - No need to modify structure

2. **Change Colors**
   - Update class names
   - Or modify `tailwind.config.ts`

3. **Add/Remove Sections**
   - Add/remove imports in `page.tsx`

4. **Update Contact Info**
   - Edit strings in components
   - Search for phone/email

5. **Change Images**
   - Replace placeholder divs with `<Image>` tags
   - Add images to `/public/images`

---

This reference covers all major components and their usage patterns. For detailed styling, see STYLING_GUIDE.md.
