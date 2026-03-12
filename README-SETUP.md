# Fashion Analytics Platform - Setup Guide

## Overview

This is a complete end-to-end MLOps platform for fashion retail analytics, featuring:
- **Backend**: Spring Boot REST API with PostgreSQL
- **Frontend**: React dashboard with interactive visualizations
- **ML Pipeline**: Python scripts for data processing and ML model training
- **Deployment**: Docker containerization with docker-compose

## Prerequisites

- Docker and Docker Compose
- Java 17+ (for local development)
- Node.js 18+ (for local development)
- Python 3.9+ (for ML pipeline)

## Quick Start with Docker

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd End-to-End-Data-Analytics-and-Recommendation-Engine-with-Interactive-BI-Visualization
   
   # Copy environment files
   cp .env.example .env
   cp dashboard/react_app/.env.example dashboard/react_app/.env
   ```

2. **Start All Services**
   ```bash
   docker-compose up -d
   ```

3. **Access Applications**
   - Frontend Dashboard: http://localhost:3000
   - Backend API: http://localhost:8080
   - MLflow UI: http://localhost:5000
   - Database: localhost:5432

## Local Development Setup

### Backend (Spring Boot)

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Configure Database**
   - Ensure PostgreSQL is running on localhost:5432
   - Create database: `fashion_analytics`
   - Update `src/main/resources/application.properties` if needed

3. **Run Application**
   ```bash
   mvn spring-boot:run
   ```

### Frontend (React)

1. **Navigate to Frontend Directory**
   ```bash
   cd dashboard/react_app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

### ML Pipeline

1. **Install Python Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run Data Ingestion**
   ```bash
   python src/ingestion/download_hm_dataset.py
   ```

3. **Build Features**
   ```bash
   python src/features/build_demand_dataset.py
   ```

4. **Train Models**
   ```bash
   python src/training/train.py
   ```

## Architecture

### Components

1. **PostgreSQL Database**
   - Stores articles, customers, and transactions
   - Auto-initialized with schema on startup

2. **Spring Boot Backend**
   - REST APIs for dashboard, sales, customers, predictions
   - JPA entities for data modeling
   - CORS enabled for frontend

3. **React Frontend**
   - Interactive dashboard with Recharts
   - Real-time data fetching from backend
   - Responsive design with TailwindCSS

4. **MLflow Tracking**
   - Experiment tracking and model registry
   - Accessible at http://localhost:5000

### API Endpoints

- `GET /api/dashboard/kpi` - Dashboard KPIs
- `GET /api/dashboard/sales` - Sales data
- `GET /api/dashboard/categories` - Revenue by category
- `GET /api/dashboard/top-products` - Top performing products
- `GET /api/dashboard/overview` - Complete dashboard data

## Environment Variables

### Backend (.env)
```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fashion_analytics
DB_USER=postgres
DB_PASSWORD=password
SERVER_PORT=8080
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:8080/api
VITE_MLFLOW_URL=http://localhost:5000
```

## Docker Services

- **postgres**: PostgreSQL 15 database
- **backend**: Spring Boot application
- **frontend**: React app served by Nginx
- **mlflow**: MLflow tracking server
- **nginx**: Reverse proxy (optional)

## Monitoring and Health Checks

All services include health checks:
- Backend: `curl http://localhost:8080/api/actuator/health`
- Frontend: `curl http://localhost:3000`
- Database: Automatic connection validation

## Troubleshooting

### Common Issues

1. **Port Conflicts**
   - Check if ports 3000, 8080, 5000, 5432 are available
   - Modify ports in docker-compose.yml if needed

2. **Database Connection**
   - Ensure PostgreSQL is running
   - Check connection string in application.properties
   - Verify database exists

3. **Frontend Not Loading**
   - Check backend API is accessible
   - Verify VITE_API_URL is correct
   - Check browser console for errors

4. **ML Pipeline Issues**
   - Verify Python dependencies are installed
   - Check data directory permissions
   - Ensure MLflow is running

### Logs

View logs for each service:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
docker-compose logs -f mlflow
```

## Development Workflow

1. **Make Changes**
   - Backend: Modify Java code in `backend/src/`
   - Frontend: Modify React code in `dashboard/react_app/src/`
   - ML: Update Python scripts in `src/`

2. **Rebuild Services**
   ```bash
   docker-compose up -d --build
   ```

3. **Test Changes**
   - Access http://localhost:3000 for frontend
   - Test APIs at http://localhost:8080

## Production Deployment

For production deployment:

1. **Update Environment Variables**
   - Use strong passwords and secrets
   - Configure production database
   - Set proper CORS origins

2. **Enable HTTPS**
   - Configure SSL certificates in nginx
   - Update environment variables

3. **Scale Services**
   - Use Docker Swarm or Kubernetes
   - Configure load balancers
   - Set up monitoring

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes and test
4. Submit pull request

## Support

For issues and questions:
- Check troubleshooting section
- Review logs for error details
- Verify all services are running
- Ensure environment variables are correctly set
