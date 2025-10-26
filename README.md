# Stock Quotes Viewer

## Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js** - Data visualization
- **Framer Motion** - Animation library
- **Axios** - HTTP client
- **Zod** - Schema validation

### Backend
- **Node.js** with **Express** - RESTful API
- **TypeScript** - Type safety
- **Jest** - Testing framework
- **Nodemailer** - Email service
- **Zod** - Schema validation

## Project Structure

```
.
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   ├── schemas/       # Validation schemas
│   │   └── types/         # TypeScript types
│   └── Dockerfile
├── backend/           # Express + TypeScript API
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/         # API routes
│   │   ├── data/          # JSON data files
│   │   └── validators/    # Validation logic
│   └── Dockerfile
└── docker-compose.yml   # Docker orchestration

```

## Getting Started

### Prerequisites

- Docker and Docker Compose installed on the target system
- (For local development) Node.js 20+

### Quick Start with Docker

The application is configured to run with Docker without requiring Node.js to be installed on your system.

```bash
# Clone or copy the project to your Ubuntu system with Docker
cd "stock-quotes-viewer"

# Build and start all services
docker-compose up --build

# The application will be available at:
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
```

### Alternative: Local Development

If you want to develop locally without Docker:

#### Backend
```bash
cd backend
npm install
npm run dev       # Starts on http://localhost:3001
npm run build     # Build for production
npm start         # Run production build
npm test          # Run tests
```

#### Frontend
```bash
cd frontend
npm install
npm run dev       # Starts on http://localhost:3000
npm run build     # Build for production
npm run preview   # Preview production build
npm test          # Run tests
npm run lint      # Lint code
```

## Environment Variables

Create a `.env` file in the root directory if needed:

```env
# Backend port (default: 3001)
PORT=3001
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password


# Frontend API URL (for Docker, use relative path)
VITE_API_URL=http://localhost:3001
```

## API Endpoints

### Companies
- `GET /api/companies` - Get all available companies

### Quotes
- `POST /api/quotes` - Get historical quotes for a company
  - Body: `{ companySymbol, startDate, endDate, email }`

## Docker Commands

```bash
# Build all services
docker-compose build

# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild and restart
docker-compose up --build --force-recreate
```

## Features

-  Real-time stock data visualization
-  Email notifications for quote requests
-  Modern, responsive UI with animations
-  Input validation with Zod
-  Comprehensive test coverage
-  Docker containerization for easy deployment
-  Mobile-friendly design

## Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

## Deployment

The application is ready for deployment to any system with Docker installed. Simply copy the project files and run `docker-compose up --build`.

## License

ISC

