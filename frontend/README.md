# Stock Quotes Viewer - Frontend

React application for viewing stock quotes with real-time charts and data visualization.

## Tech Stack

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **Zod** - Schema validation

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Development

The app is structured as follows:

- `src/components/` - React components
- `src/services/` - API services
- `src/schemas/` - Zod validation schemas
- `src/types/` - TypeScript type definitions

## Docker

To run with Docker:

```bash
# From the project root
docker-compose up --build

# Or build and run separately
docker-compose build
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
