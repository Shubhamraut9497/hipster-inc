# ThemeShop - Multi-Theme E-commerce Platform

## Overview

ThemeShop is a modern e-commerce platform that demonstrates dynamic theming capabilities with three distinct visual themes. Built as a full-stack TypeScript application using React and Express, it showcases how the same application can provide completely different user experiences through theme switching. The platform fetches real product data from the FakeStore API and provides a complete shopping interface with product browsing, categorization, and contact functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **Styling**: Tailwind CSS with CSS custom properties for dynamic theming
- **Theme System**: Custom context-based theme provider supporting three distinct themes:
  - Theme 1: Minimal/Clean (blue accent, Inter font)
  - Theme 2: Professional/Dark (yellow accent, Playfair Display font)
  - Theme 3: Playful/Colorful (pink accent, Pacifico font)

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured error handling and request logging
- **Development Server**: Vite integration for hot module replacement in development
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Session Management**: Configured for connect-pg-simple (PostgreSQL session store)

### Data Layer
- **Database ORM**: Drizzle ORM configured for PostgreSQL with migration support
- **Schema Definition**: Centralized schema definitions in `/shared` directory using Zod for validation
- **External API**: Integration with FakeStore API for product data
- **Data Validation**: Runtime schema validation using Zod for all API endpoints and forms

### Component Architecture
- **Layout System**: Consistent header/footer layout with theme-aware navigation
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Error Boundaries**: Comprehensive error handling with user-friendly error states
- **Loading States**: Dedicated loading components with theme-aware styling
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### Build and Development
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Development Environment**: Hot reload for both frontend and backend changes
- **Type Safety**: Strict TypeScript configuration with path mapping for clean imports
- **Code Organization**: Monorepo structure with shared types and utilities

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form for form management
- **Backend Framework**: Express.js with TypeScript support via tsx
- **Build Tools**: Vite (frontend), esbuild (backend production builds)

### Database and ORM
- **Database**: PostgreSQL (configured via Drizzle)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Database Driver**: @neondatabase/serverless for PostgreSQL connections
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Styling Framework**: Tailwind CSS with PostCSS and Autoprefixer
- **UI Components**: shadcn/ui component system built on Radix primitives
- **Icons**: Font Awesome via CDN, Lucide React for component icons
- **Fonts**: Google Fonts (Inter, Playfair Display, Open Sans, Pacifico, Nunito)

### Data Management
- **State Management**: TanStack React Query for server state and caching
- **Validation**: Zod for runtime type validation and schema definition
- **HTTP Client**: Native fetch with custom wrapper for API requests
- **Form Validation**: @hookform/resolvers for Zod integration with React Hook Form

### Development and Quality Tools
- **TypeScript**: Strict configuration for type safety
- **Development Server**: Vite dev server with HMR
- **Error Handling**: @replit/vite-plugin-runtime-error-modal for development
- **Code Mapping**: @replit/vite-plugin-cartographer for Replit integration

### External Services
- **Product Data**: FakeStore API (https://fakestoreapi.com) for product and category information
- **Email/Contact**: Ready for integration (currently logs to console)
- **Image Hosting**: External product images via FakeStore API
- **CDN Services**: Font Awesome icons, Google Fonts