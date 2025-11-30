# 70MM Short Film Contest - Design Guidelines

## Design Approach
**Reference-Based Approach**: Inspired by BookMyShow and Netflix, but with a signature black-gold aesthetic matching the Rhythms logo. This is a premium, cinematic ticket booking experience.

## Color System
- **Primary Background**: Pure black (#000000)
- **Primary Accent**: Metallic gold, warm gold highlights
- **Effects**: Soft glows, spotlight effects, cinematic gradients
- **Contrast**: High-contrast gold typography on black backgrounds

## Visual Theme
Premium, elegant, cinematic feel with:
- Glassmorphism effects
- Soft-light glows around cards and buttons
- Spotlight effects (especially hero section)
- Rounded, modern UI cards
- Gold borders with subtle inner glow on interactive elements

## Typography Hierarchy
- **Hero Title**: Large, bold, cinematic typography
- **Section Headings**: Gold color, prominent
- **Body Text**: Clean, high-contrast on black
- **Buttons**: Gold accent text/backgrounds

## Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm
- Section padding: py-16 to py-24
- Card spacing: gap-6 to gap-8
- Component padding: p-6 to p-8

## Component Library

### Navigation
- Sticky navigation with Rhythms logo (left-aligned)
- Menu items: Home, Shows, Event Info, Contact
- Gold hover animations on links
- Black background with subtle transparency
- Responsive mobile hamburger menu

### Cards (Show Cards, Seat Selection, Tickets)
- Black background base
- Gold borders (1-2px)
- Subtle inner glow effect
- Rounded corners (rounded-lg to rounded-xl)
- Hover state: Enhanced gold glow

### Buttons
- **Primary CTA**: Gold background with black text
- **Secondary**: Black with gold border
- Buttons on images: Blurred backgrounds (backdrop-blur)
- No custom hover states (Button component handles this)

### Forms (Checkout Page)
- Black input fields with gold borders
- Gold focus states
- Clean, minimal design
- Order summary panel: Gold-bordered sidebar

### Seat Selection Interface
- Grid layout similar to BookMyShow
- Available seats: Dark gray/black
- Selected seats: Gold glow/highlight
- Occupied seats: Subtle indicator
- Real-time updates via Supabase
- Auto-updating price total in gold

### Ticket Design
- Black card with gold borders
- QR code integration
- Seat numbers, show details clearly displayed
- Downloadable/printable format

### Footer
- Black base with gold thin borders
- Social media icons in gold
- Contact details and GRIET address
- Minimalist design

## Animations
Use sparingly for premium feel:
- Fade-in on scroll
- Smooth slide transitions
- Gold glow pulsing on hover
- Spotlight effect on hero section

## Page-Specific Requirements

### Homepage Hero
- Full-height cinematic section
- Spotlight effect background
- Title: "70MM – Short Film Contest"
- Subtitle: "Presented by Rhythms, The Official Cultural Club of GRIET"
- Two buttons: "Book Tickets" (primary gold), "About Event" (secondary)
- Glassmorphism or soft-light glow treatment

### Shows Page
- 3 show cards in grid layout (responsive: 1 column mobile, 2-3 desktop)
- Each card displays: Date & Time, Price, Available Seats, "Book Now" button
- Gold borders with inner glow on cards

### Event Info Page
- Text-heavy sections with gold typography
- Black background with soft gradient
- History of Rhythms club
- 70MM contest information
- Elegant, readable layout

## Images
- **Hero Section**: Use a cinematic image related to film/events with dark overlay to maintain black-gold theme
- **Event Info Page**: Optional imagery of Rhythms club activities or film-related visuals
- All images should have dark overlays to maintain cohesive black aesthetic

## Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Stack cards vertically on mobile
- Hamburger menu for mobile navigation
- Touch-friendly seat selection on mobile

## Technical Requirements
- Supabase integration for real-time seat availability
- QR code generation for tickets
- Form validation with gold error states
- Loading states with gold accent spinners