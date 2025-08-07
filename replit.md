# Excel File Processing Application - Project Documentation

## Project Overview
Advanced full-stack web application for Excel file processing, data comparison, mapping, and OCR capabilities. Built with modern TypeScript, React, and Express.js architecture.

## Architecture Summary

### Technology Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Shadcn/ui, AG Grid
- **Backend**: Node.js, Express.js, TypeScript, Drizzle ORM
- **Database**: PostgreSQL (with in-memory fallback)
- **File Processing**: XLSX, Sharp, Tesseract.js OCR
- **Development**: TSX, ESBuild, Hot reload

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend with API routes
- `shared/` - Common TypeScript schemas and types
- Configuration files for Vite, Tailwind, TypeScript, and Drizzle

### Key Features
1. Multi-format file support (Excel, CSV, images, text)
2. Side-by-side file comparison with visual highlighting
3. Interactive Excel-like data grid using AG Grid
4. OCR text extraction from images
5. Template-based data filtering and mapping
6. Real-time file processing and status updates

## Development Guidelines

### Architecture Principles
- Frontend-heavy architecture with minimal backend API
- Shared TypeScript schemas for consistency
- In-memory storage by default (PostgreSQL optional)
- Component-based React structure with proper TypeScript typing

### Code Standards
- TypeScript strict mode enabled
- Functional React components with hooks
- TanStack Query for server state management
- React Hook Form with Zod validation
- Tailwind CSS with Shadcn components

### File Processing Capabilities
- **Excel/CSV**: Data extraction, formula preservation, formatting
- **Images**: OCR with preprocessing, thumbnail generation
- **Text**: Direct content parsing and structuring
- **Multi-format**: Unified processing pipeline

## API Structure

### Core Endpoints
- `POST /api/upload` - File upload and processing
- `GET /api/files` - List processed files
- `GET /api/files/:id` - Get specific file
- `PATCH /api/files/:id` - Update file data
- `DELETE /api/files/:id` - Remove file

### Storage Interface
Abstract storage layer supporting both in-memory and database persistence with CRUD operations for file management.

## Recent Changes

### 2025-01-08: Documentation Creation
- Created comprehensive README.md with detailed build instructions
- Added replit.md for project documentation and future reference
- Documented complete technology stack and architecture
- Provided deployment guides for multiple platforms

## User Preferences
- Language: English
- Documentation: Prefers comprehensive, detailed instructions
- Format: Professional, structured documentation for GitHub

## Development Workflow
1. Development server: `npm run dev` (port 5000)
2. Production build: `npm run build`
3. Database migrations: `npm run db:push`
4. Type checking: `npm run check`

## Deployment Notes
- Single-port architecture (5000) for easy deployment
- Environment variable support for database configuration
- Optimized for Replit deployment with development configurations
- Production build creates optimized frontend and backend bundles