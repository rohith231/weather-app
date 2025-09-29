# Weather Data Aggregation API & Frontend

A full-stack application that fetches weather data from a third-party API, calculates average temperatures, and displays the results through a modern web interface.

## 🌟 Features

- **RESTful API** built with Node.js and Express
- **Modern Frontend** built with Next.js and React
- **Real-time Weather Data** from Open-Meteo API
- **Redis Caching** for improved performance
- **Docker Support** for easy deployment
- **Comprehensive Testing** with Jest
- **API Documentation** with Swagger/OpenAPI
- **Responsive Design** with Tailwind CSS

## 🏗️ Architecture

\`\`\`
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│   Frontend      │◄──►│   Backend API   │◄──►│   Open-Meteo    │
│   (Next.js)     │    │   (Express)     │    │   Weather API   │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │                 │
                       │   Redis Cache   │
                       │                 │
                       └─────────────────┘
\`\`\`

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git

### Using Docker (Recommended)

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd weather-app
   \`\`\`

2. **Start the application**
   \`\`\`bash
   # Production environment
   make prod
   
   # Or development environment
   make dev
   \`\`\`

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - API Documentation: http://localhost:3001/api-docs

### Local Development

1. **Backend Setup**
   \`\`\`bash
   cd backend
   npm install
   npm run dev
   \`\`\`

2. **Frontend Setup**
   \`\`\`bash
   cd frontend
   npm install
   npm run dev
   \`\`\`

3. **Redis Setup**
   \`\`\`bash
   docker run -d -p 6379:6379 redis:7-alpine
   \`\`\`

## 📖 API Documentation

### GET /weather/average

Fetches and calculates the average temperature for a specified city over a given number of days.

**Parameters:**
- `city` (string, required): City name
- `days` (integer, required): Number of days (1-30)

**Example Request:**
\`\`\`bash
curl "http://localhost:3001/weather/average?city=London&days=7"
\`\`\`

**Example Response:**
\`\`\`json
{
  "city": "London",
  "country": "United Kingdom",
  "days": 7,
  "averageTemperature": 15.5,
  "unit": "°C",
  "dateRange": {
    "start": "2024-01-01",
    "end": "2024-01-07"
  },
  "cached": false
}
\`\`\`

**Error Responses:**
- `400`: Missing or invalid parameters
- `404`: City not found
- `500`: Internal server error

## 🧪 Testing

### Backend Tests
\`\`\`bash
cd backend
npm test

# With coverage
npm run test:coverage
\`\`\`

### Frontend Tests
\`\`\`bash
cd frontend
npm test

# Watch mode
npm run test:watch
\`\`\`

### Docker Tests
\`\`\`bash
make test
\`\`\`

## 🐳 Docker Commands

The project includes a Makefile with convenient commands:

\`\`\`bash
make help     # Show available commands
make dev      # Start development environment
make prod     # Start production environment
make build    # Build all Docker images
make up       # Start all services
make down     # Stop all services
make logs     # View logs from all services
make clean    # Remove all containers and volumes
make test     # Run tests
\`\`\`

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
\`\`\`env
PORT=3001
NODE_ENV=development
REDIS_URL=redis://localhost:6379
\`\`\`

**Frontend (.env.local)**
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:3001
\`\`\`

### Docker Environment

The application uses different configurations for development and production:

- **Development**: Hot reloading, detailed logging, development dependencies
- **Production**: Optimized builds, minimal logging, production-only dependencies

## 📊 Performance Features

### Caching Strategy
- **Redis Cache**: API responses cached for 10 minutes
- **Fallback Cache**: In-memory cache when Redis is unavailable
- **Cache Headers**: Proper HTTP caching headers

### Optimization
- **Docker Multi-stage Builds**: Smaller production images
- **Next.js Optimization**: Automatic code splitting and optimization
- **Health Checks**: Container health monitoring
- **Graceful Shutdown**: Proper cleanup on container stop

## 🛠️ Development

### Project Structure
\`\`\`
weather-app/
├── backend/
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── tests/           # Test files
│   └── server.js        # Express server
├── frontend/
│   ├── app/             # Next.js app directory
│   ├── components/      # React components
│   ├── types/           # TypeScript types
│   └── __tests__/       # Test files
├── docker-compose.yml   # Production Docker setup
├── docker-compose.dev.yml # Development Docker setup
└── Makefile            # Development commands
\`\`\`

### Adding New Features

1. **Backend**: Add routes in `backend/routes/`, business logic in `backend/services/`
2. **Frontend**: Add components in `frontend/components/`, pages in `frontend/app/`
3. **Tests**: Add tests in respective `tests/` or `__tests__/` directories
4. **Documentation**: Update API documentation in route files using JSDoc

## 🚀 Deployment

### Production Deployment

1. **Build and start**
   \`\`\`bash
   make prod
   \`\`\`

2. **Environment Setup**
   - Set production environment variables
   - Configure Redis connection
   - Set up reverse proxy (nginx/Apache)

### Cloud Deployment

The application can be deployed on:
- **Vercel** (Frontend) + **Railway/Render** (Backend)
- **AWS ECS/EKS**
- **Google Cloud Run**
- **DigitalOcean App Platform**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Port conflicts**: Change ports in docker-compose.yml
2. **Redis connection**: Ensure Redis is running and accessible
3. **API timeouts**: Check network connectivity to Open-Meteo API
4. **Build failures**: Clear Docker cache with `docker system prune`

### Logs

View application logs:
\`\`\`bash
make logs

# Or specific service
docker-compose logs -f backend
docker-compose logs -f frontend
\`\`\`

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check existing GitHub issues
4. Create a new issue with detailed information
\`\`\`

```json file="" isHidden
