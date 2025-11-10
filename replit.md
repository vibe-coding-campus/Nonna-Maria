# Nonna Maria's Kitchen - E-commerce Platform

## Overview

Nonna Maria's Kitchen is an e-commerce website for a family-run Italian specialty food business based in Brooklyn. The platform enables Maria and Giuseppe Rossi to sell their authentic Italian products online, featuring a product catalog, shopping cart, and Stripe payment integration. The site emphasizes warmth, heritage, and emotional storytelling to connect with customers seeking artisanal Italian foods.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component Strategy:**
- Shadcn/ui component library based on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component aliases configured via `@/components`, `@/lib`, `@/hooks` paths

**State Management:**
- TanStack Query (React Query) for server state management and API data caching
- React Context API for cart state management with localStorage persistence
- React Hook Form with Zod validation for form handling

**Design System:**
- Custom color system using HSL values with CSS variables for theming
- Typography: Playfair Display (serif headings), Open Sans (body), Architects Daughter (handwritten accents)
- Generous spacing units (4, 6, 8, 12, 16, 20) optimized for older demographics
- Large touch targets (minimum 44px) for accessibility
- Mobile-first responsive design with breakpoint at 768px

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM module system (type: "module" in package.json)
- Custom middleware for request logging and JSON response capturing

**API Design:**
- RESTful endpoints under `/api` prefix
- Product routes: GET `/api/products`, GET `/api/products/:id`
- Payment route: POST `/api/create-payment-intent`
- Contact route: POST `/api/contact` (inferred from frontend usage)
- Order creation: POST `/api/orders` (inferred from checkout flow)

**Data Layer:**
- Drizzle ORM for type-safe database operations
- PostgreSQL dialect configured
- In-memory storage implementation (`MemStorage`) for development with seeded product data
- Schema-first approach with Zod validation schemas derived from Drizzle tables

**Development Server:**
- Custom Vite integration with middleware mode
- Hot module replacement (HMR) over HTTP server
- Replit-specific plugins for development environment

### Data Storage Solutions

**Database Schema:**
- **Products Table:** Stores product catalog with fields for name, category, description, price, images, ingredients, storytelling content, preparation methods, storage instructions, stock quantity, and refrigeration requirements
- **Orders Table:** Contains customer information, shipping details, order items (as JSON), payment details, and order totals
- **Contact Inquiries Table:** Stores customer contact form submissions

**Data Modeling:**
- Product categories: Sauces, Meats, Pasta, Gift Boxes
- Decimal precision for pricing (10,2)
- Boolean flags for featured products and refrigeration requirements
- JSON storage for flexible order item structures

**Storage Strategy:**
- Development: In-memory Map-based storage with pre-seeded products
- Production: PostgreSQL via Neon serverless driver
- Cart data: Browser localStorage for client-side persistence

### Authentication and Authorization

**Current Implementation:**
- No authentication system implemented
- Public access to all product browsing and purchasing features
- Session management infrastructure present via `connect-pg-simple` but not actively used

**Design Decision:**
This is appropriate for a small family business e-commerce site where the primary use case is anonymous shopping. Future expansion could add admin authentication for product management.

### External Dependencies

**Payment Processing:**
- **Stripe:** Payment intent-based checkout flow
- Client: `@stripe/stripe-js` and `@stripe/react-stripe-js` for embedded payment forms
- Server: Official Stripe SDK with API version 2023-10-16
- Graceful degradation when Stripe keys not configured

**Database:**
- **Neon Serverless PostgreSQL:** Cloud-hosted PostgreSQL via `@neondatabase/serverless` driver
- Connection via `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations in `/migrations` directory

**Asset Storage:**
- Generated product images stored in `/attached_assets/generated_images/` directory
- Static asset serving through Vite alias `@assets`

**Third-Party UI Libraries:**
- Radix UI primitives for accessible, unstyled components (accordion, dialog, dropdown, popover, toast, etc.)
- Lucide React for icon system
- React Icons (specifically `react-icons/si` for social media icons)
- cmdk for command menu functionality (installed but not actively used)

**Development Tools:**
- Replit-specific Vite plugins for runtime error overlay, cartographer, and dev banner
- TSX for TypeScript execution in development
- esbuild for production server bundling

**Form Validation:**
- Zod for schema validation
- @hookform/resolvers for integrating Zod with React Hook Form
- Validation schemas derived from Drizzle tables via `drizzle-zod`

**Session Management:**
- `connect-pg-simple` for PostgreSQL session store (configured but not actively used)
- Infrastructure in place for future admin or user account features