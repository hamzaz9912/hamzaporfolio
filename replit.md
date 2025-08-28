# Portfolio Website - Full-Stack MERN Application

## Overview

This is a personal portfolio website built as a full-stack MERN application showcasing Muhammad Hamza's work as a MERN Stack Developer. The application features a modern, responsive design with interactive sections including hero, about, skills, projects, and contact forms. It's architected as a monorepo with separate client and server directories, using TypeScript throughout for type safety.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client is built using React with Vite as the build tool and bundler. The application uses a component-based architecture with the following key decisions:

- **React Router Alternative**: Uses Wouter for lightweight client-side routing, chosen for its minimal bundle size and simplicity compared to React Router
- **UI Component Library**: Implements shadcn/ui components built on Radix UI primitives, providing accessible and customizable components
- **Styling**: Tailwind CSS for utility-first styling with CSS variables for theming support
- **State Management**: React Query (TanStack Query) for server state management and data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
The server is built with Express.js following a lightweight REST API pattern:

- **Framework**: Express.js chosen for its simplicity and middleware ecosystem
- **Development Setup**: Uses Vite in middleware mode for hot module replacement during development
- **Storage Interface**: Implements a storage abstraction layer with in-memory storage as default, allowing easy swapping to database implementations
- **Error Handling**: Centralized error handling middleware for consistent error responses

### Data Storage Solutions
Currently implements an in-memory storage solution with plans for database integration:

- **Development Storage**: MemStorage class provides CRUD operations for development and testing
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions and migrations setup
- **Schema Management**: TypeScript-first schema definitions with Zod validation integration

### Build and Deployment Strategy
The application uses a monorepo structure with shared TypeScript configurations:

- **Build Process**: Vite for client bundling, esbuild for server compilation to support ESM modules
- **Development**: Hot reload support for both client and server code
- **Production**: Static file serving from Express server with optimized client bundle

### Authentication and Authorization
Basic user schema is defined but authentication is not yet implemented:

- **User Model**: PostgreSQL schema with username/password fields
- **Future Implementation**: Ready for session-based or JWT authentication integration

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives for components
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **React Icons**: Icon library with various icon sets (Simple Icons for brands)
- **Lucide React**: Feather-inspired icon library for UI elements

### Development and Build Tools
- **Vite**: Next-generation frontend build tool with HMR support
- **TypeScript**: Type-safe development across the entire stack
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **ESBuild**: Fast JavaScript bundler for server-side code

### Data Management
- **Drizzle ORM**: TypeScript ORM for PostgreSQL with type-safe queries
- **Drizzle Kit**: Migration and schema management tool
- **Neon Database**: Serverless PostgreSQL provider for production deployment
- **React Query**: Server state management and caching library

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Session Management (Configured)
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express Session**: Session middleware for user authentication (ready for implementation)

### Development Experience
- **Replit Integration**: Vite plugins for Replit development environment
- **Runtime Error Overlay**: Development error reporting and debugging tools