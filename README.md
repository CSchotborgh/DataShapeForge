# Excel File Processing Web Application

An advanced full-stack web application for Excel file processing, comparison, data mapping, and OCR capabilities. Built with React, TypeScript, Express.js, and modern web technologies.

## 🚀 Features

- **Multi-format File Support**: Excel (XLSX), CSV, images (JPG, PNG), and text files
- **Side-by-side File Comparison**: Compare data between different files with visual highlighting
- **Advanced Data Grid**: Interactive spreadsheet-like interface using AG Grid
- **OCR Text Extraction**: Extract text from images using Tesseract.js
- **Template-based Filtering**: Apply and save data filters and mappings
- **Real-time Processing**: Live data updates and processing status
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with functional components and hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - High-quality React components built on Radix UI
- **AG Grid** - Enterprise-grade data grid for Excel-like interface
- **TanStack Query** - Powerful data synchronization and caching
- **Wouter** - Lightweight React router
- **React Hook Form** - Performant forms with validation
- **Framer Motion** - Smooth animations and transitions

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **TypeScript** - Type-safe server development
- **Drizzle ORM** - TypeScript-first database toolkit
- **PostgreSQL** - Primary database (with in-memory fallback)
- **Multer** - File upload handling
- **Sharp** - High-performance image processing
- **Tesseract.js** - OCR text extraction
- **XLSX** - Excel file processing

### Development & Build Tools
- **ESBuild** - Fast JavaScript bundler for production builds
- **Drizzle Kit** - Database migrations and schema management
- **TSX** - TypeScript execution for development

## 📋 Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **PostgreSQL** (optional - uses in-memory storage by default)
- **Git** - [Download here](https://git-scm.com/)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd excel-processing-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Database (optional - uses in-memory storage if not provided)
DATABASE_URL=postgresql://username:password@localhost:5432/database_name

# Optional: OCR language data path
TESSDATA_PREFIX=./
```

### 4. Database Setup (Optional)

If using PostgreSQL, run database migrations:

```bash
npm run db:push
```

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## 📁 Project Structure

```
excel-processing-app/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── ui/        # Shadcn UI components
│   │   │   ├── excel-grid.tsx    # AG Grid implementation
│   │   │   ├── file-upload.tsx   # File upload component
│   │   │   ├── template-filter.tsx # Data filtering
│   │   │   └── export-button.tsx  # Data export functionality
│   │   ├── pages/         # Route components
│   │   │   ├── home.tsx   # Main dashboard
│   │   │   ├── compare.tsx # File comparison view
│   │   │   └── error-data.tsx # Error handling page
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and configurations
│   │   ├── App.tsx        # Main application component
│   │   └── main.tsx       # Application entry point
│   └── index.html         # HTML template
├── server/                 # Backend Express application
│   ├── utils/             # Server utilities
│   │   ├── image-processor.ts # Image processing logic
│   │   └── text-parser.ts     # OCR text parsing
│   ├── routes.ts          # API route definitions
│   ├── storage.ts         # Data storage abstraction
│   ├── index.ts           # Server entry point
│   └── vite.ts            # Vite integration for development
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Database schema and types
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── drizzle.config.ts      # Database configuration
└── theme.json             # UI theme configuration
```

## 🔨 Build Process

### Development Build

The development server uses Vite for the frontend and TSX for the backend:

```bash
npm run dev
```

This command:
1. Starts the Express server with TypeScript support via TSX
2. Integrates Vite dev server for hot module replacement
3. Serves both frontend and backend on port 5000
4. Enables real-time file watching and auto-reload

### Production Build

```bash
npm run build
```

This creates:
1. **Frontend Build**: Vite bundles the React app into `dist/public/`
2. **Backend Build**: ESBuild compiles the Express server into `dist/`

### Start Production Server

```bash
npm start
```

## 🏗️ Architecture Overview

### Frontend Architecture

The frontend follows modern React patterns:

- **Component-Based**: Modular, reusable components using TypeScript
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with Shadcn components for consistent design
- **Forms**: React Hook Form with Zod validation for type-safe forms
- **Data Grid**: AG Grid for Excel-like data manipulation

### Backend Architecture

The backend uses a layered architecture:

- **Routes Layer**: Express routes in `server/routes.ts` handling HTTP requests
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database storage
- **Processing Layer**: Specialized utilities for file processing, OCR, and image manipulation
- **Schema Layer**: Shared TypeScript types and Zod schemas for data validation

### Data Flow

1. **File Upload**: Multer handles multipart uploads
2. **Processing**: Files are processed based on type (Excel, image, text)
3. **Storage**: Processed data is stored via the storage interface
4. **API Response**: Structured data is returned to the frontend
5. **UI Update**: TanStack Query updates the UI with fresh data

## 🔌 API Endpoints

### File Management

- `POST /api/upload` - Upload and process files
- `GET /api/files` - List all processed files
- `GET /api/files/:id` - Get specific file data
- `PATCH /api/files/:id` - Update file data or mapping
- `DELETE /api/files/:id` - Delete a file

### File Processing Support

- **Excel/CSV**: Extracts data, formulas, formatting, and structure
- **Images**: OCR text extraction with image preprocessing
- **Text Files**: Direct content parsing and structuring

## 🎨 Customization

### Theme Configuration

Modify `theme.json` to customize the UI appearance:

```json
{
  "variant": "professional",    // professional | tint | vibrant
  "primary": "#217346",        // Primary color
  "appearance": "light",       // light | dark | system
  "radius": 0.5               // Border radius (0-1)
}
```

### Adding New Components

1. Create components in `client/src/components/`
2. Use TypeScript and follow existing patterns
3. Leverage Shadcn components for consistency
4. Add proper props typing and export

### Extending API

1. Add new routes in `server/routes.ts`
2. Update storage interface in `server/storage.ts` if needed
3. Add corresponding schema types in `shared/schema.ts`
4. Update frontend queries and mutations

## 🧪 Development Workflow

### Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Code linting (configuration can be added)
- **Type Safety**: Shared schemas ensure frontend-backend consistency

### Database Development

If using PostgreSQL:

```bash
# Push schema changes to database
npm run db:push

# Generate migrations (if using migration files)
npx drizzle-kit generate

# Apply migrations
npx drizzle-kit migrate
```

### File Processing Development

Test different file types:

1. **Excel Files**: Upload .xlsx files to test spreadsheet processing
2. **CSV Files**: Upload .csv files for tabular data processing
3. **Images**: Upload .jpg/.png files to test OCR functionality
4. **Text Files**: Upload .txt files for direct text processing

## 🚀 Deployment Options

### Replit Deployment

The application is optimized for Replit deployment:

1. The project includes Replit-specific configurations
2. Uses environment variables for database connections
3. Single-port architecture (port 5000) for easy deployment

### Traditional Deployment

For other platforms:

1. **Build**: Run `npm run build`
2. **Environment**: Set `NODE_ENV=production`
3. **Database**: Configure `DATABASE_URL` for PostgreSQL
4. **Start**: Run `npm start`

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**: Change port in `server/index.ts` or kill the process using port 5000
2. **Database Connection**: Verify `DATABASE_URL` or remove it to use in-memory storage
3. **File Upload Issues**: Check file size limits in `server/routes.ts` (current: 10MB)
4. **OCR Not Working**: Ensure `eng.traineddata` file is present in the root directory

### Development Issues

1. **TypeScript Errors**: Run `npm run check` to see all TypeScript issues
2. **Build Failures**: Check `dist/` folder permissions and available disk space
3. **Hot Reload Issues**: Restart the development server

## 📚 Learning Resources

### Technologies Used

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [AG Grid Documentation](https://www.ag-grid.com/react-data-grid/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Shadcn/ui](https://ui.shadcn.com/)

### Advanced Topics

- **Custom Components**: Learn to create reusable components with proper TypeScript typing
- **State Management**: Understand TanStack Query for server state management
- **File Processing**: Explore XLSX library capabilities for advanced Excel features
- **Image Processing**: Learn Sharp library for image manipulation and optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make changes with proper TypeScript typing
4. Test your changes thoroughly
5. Commit with descriptive messages
6. Push to your fork and create a pull request

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

**Built with ❤️ using modern web technologies**