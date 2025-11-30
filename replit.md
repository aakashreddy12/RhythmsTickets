# 70MM Short Film Contest - Ticket Booking Platform

## Overview

This is a premium ticket booking web application for the "70MM Short Film Contest" event, organized by Rhythms, the official cultural club of GRIET. The platform provides a cinematic booking experience inspired by platforms like BookMyShow and Netflix, featuring a distinctive black-gold aesthetic that matches the Rhythms brand identity.

The application enables users to browse available shows, select seats in real-time, complete bookings, and receive digital tickets with QR codes. It's designed to deliver a high-end, elegant user experience befitting a cultural film event.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing, providing a lightweight alternative to React Router.

**State Management**: TanStack Query (React Query) for server state management, caching, and data fetching. Local component state managed with React hooks.

**UI Component Library**: Radix UI primitives wrapped with custom styling via shadcn/ui components. This approach provides accessible, unstyled components that are customized to match the black-gold design system.

**Styling**: Tailwind CSS with a custom configuration implementing the black-gold color scheme. CSS variables are used extensively for theming, with glassmorphism effects, gold gradients, and glow effects defined as utility classes.

**Form Management**: React Hook Form with Zod for schema validation, ensuring type-safe form handling and robust validation.

### Backend Architecture

**Server Framework**: Express.js running on Node.js, configured as an ESM module.

**API Design**: RESTful API endpoints for shows, seats, and bookings. The server acts as a thin layer between the frontend and data sources.

**Data Layer**: Currently using demo/in-memory data with Supabase integration prepared but not fully implemented. The architecture is designed to easily switch from demo data to live database queries.

**Build Strategy**: Custom build script using esbuild for server bundling and Vite for client bundling. The server bundles specific dependencies (allowlist) to reduce file system calls and improve cold start performance.

### Design System

**Color Palette**: 
- Primary background: Pure black (#000000)
- Accent colors: Metallic gold, warm gold highlights
- Custom CSS variables for consistent theming across light/dark modes

**Typography Hierarchy**:
- Cinematic font (Cinzel) for headings and brand elements
- Inter for body text
- Playfair Display for serif accents

**Visual Effects**:
- Glassmorphism with backdrop blur
- Gold glow effects on interactive elements
- Spotlight effects for hero sections
- Smooth animations and transitions

**Component Patterns**:
- Cards with gold borders and subtle inner glow
- Gold gradient buttons for primary actions
- Outlined buttons for secondary actions
- Responsive design with mobile-first approach

### Key Pages and Features

1. **Homepage**: Hero section with spotlight effects, featured shows, and event highlights
2. **Shows Listing**: Display of all available shows with real-time seat availability
3. **Seat Selection**: Interactive seat map with real-time booking status
4. **Checkout**: Customer details form with order summary
5. **Ticket Display**: Digital ticket with QR code for venue entry
6. **Event Info**: Information about Rhythms club and contest history
7. **Contact**: Contact form and organizational details

### Schema Design

**Show**: Contains show details including name, date, time, price, venue, and seat availability.

**Seat**: Represents individual seats with row/number identification and booking status (available, booked, selected).

**Booking**: Stores customer information, selected seats, total amount, and generates QR codes for ticket validation.

All schemas are defined with Zod validation for runtime type safety and are shared between client and server via the `/shared` directory.

### Data Flow

1. Client requests show data via TanStack Query
2. Express API endpoints return show and seat information
3. User selections are managed in component state
4. Booking submission triggers POST request with validated customer data
5. Server creates booking record and generates QR code
6. Client redirects to ticket page displaying booking confirmation

### Session and State Management

Currently using client-side state management only. No authentication or user sessions implemented, as bookings are tied to email addresses rather than user accounts.

## External Dependencies

### Database and Backend Services

**Supabase**: Configured for PostgreSQL database hosting and real-time subscriptions. Environment variables required:
- `SUPABASE_URL`: Supabase project URL
- `SUPABASE_ANON_KEY`: Anonymous public API key

**Drizzle ORM**: Database toolkit configured for PostgreSQL with schema migrations. Uses `drizzle-kit` for schema management and migrations.

**NeonDB Serverless**: PostgreSQL driver for serverless environments (`@neondatabase/serverless`).

### UI and Component Libraries

**Radix UI**: Comprehensive set of unstyled, accessible UI primitives including:
- Dialog, Dropdown, Popover for overlays
- Accordion, Tabs, Collapsible for content organization
- Form controls (Checkbox, Radio, Select, Switch)
- Navigation components

**shadcn/ui**: Component collection built on Radix UI with custom styling configuration defined in `components.json`.

**Lucide React**: Icon library providing consistent iconography throughout the application.

### Form and Validation

**React Hook Form**: Form state management with performance optimization.

**Zod**: Schema validation library for runtime type checking and form validation. Integrated with Drizzle via `drizzle-zod`.

### Utilities and Tooling

**class-variance-authority (CVA)**: Utility for managing component variants and conditional classes.

**clsx** and **tailwind-merge**: Class name utilities for conditional styling.

**date-fns**: Date manipulation and formatting library.

**QR Code Generation**: `qrcode.react` for generating QR codes on tickets.

**wouter**: Lightweight routing library for React applications.

### Development Tools

**TypeScript**: Strict type checking enabled across the entire codebase.

**Vite**: Fast development server and build tool with HMR support.

**PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins.

**ESBuild**: Fast JavaScript bundler used for server-side code.

### Replit-Specific Integrations

**Vite Plugins**:
- `@replit/vite-plugin-runtime-error-modal`: Development error overlay
- `@replit/vite-plugin-cartographer`: Code navigation and mapping
- `@replit/vite-plugin-dev-banner`: Development environment banner

These plugins are conditionally loaded only in development mode when running on Replit.