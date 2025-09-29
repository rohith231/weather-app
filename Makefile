# Weather App Docker Commands

.PHONY: help build up down logs clean test dev prod

# Default target
help:
	@echo "Weather Data Aggregation App"
	@echo "Available commands:"
	@echo "  make dev     - Start development environment"
	@echo "  make prod    - Start production environment"
	@echo "  make build   - Build all Docker images"
	@echo "  make up      - Start all services"
	@echo "  make down    - Stop all services"
	@echo "  make logs    - View logs from all services"
	@echo "  make clean   - Remove all containers and volumes"
	@echo "  make test    - Run tests"

# Development environment
dev:
	@echo "Starting development environment..."
	docker-compose -f docker-compose.dev.yml up --build

# Production environment
prod:
	@echo "Starting production environment..."
	docker-compose up --build -d

# Build all images
build:
	@echo "Building all Docker images..."
	docker-compose build

# Start services
up:
	@echo "Starting all services..."
	docker-compose up -d

# Stop services
down:
	@echo "Stopping all services..."
	docker-compose down

# View logs
logs:
	@echo "Viewing logs..."
	docker-compose logs -f

# Clean up everything
clean:
	@echo "Cleaning up containers and volumes..."
	docker-compose down -v --remove-orphans
	docker-compose -f docker-compose.dev.yml down -v --remove-orphans
	docker system prune -f

# Run tests
test:
	@echo "Running backend tests..."
	docker-compose exec backend npm test
	@echo "Running frontend tests..."
	docker-compose exec frontend npm test
