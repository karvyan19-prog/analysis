#!/bin/bash

# Platform Edukasi Literasi Politik - Deployment Script
# Author: Development Team
# Version: 1.0.0

set -e

echo "🚀 Starting Platform Edukasi Literasi Politik Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="platform-edukasi-literasi-politik"
BACKEND_PORT=8000
FRONTEND_PORT=3000
ML_API_PORT=5000

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_section() {
    echo -e "\n${BLUE}=== $1 ===${NC}"
}

# Check prerequisites
check_prerequisites() {
    print_section "Checking Prerequisites"
    
    # Check Node.js
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node -v)
        print_status "Node.js found: $NODE_VERSION"
    else
        print_error "Node.js not found. Please install Node.js >= 18.17.0"
        exit 1
    fi
    
    # Check PHP
    if command -v php &> /dev/null; then
        PHP_VERSION=$(php -v | head -n 1)
        print_status "PHP found: $PHP_VERSION"
    else
        print_error "PHP not found. Please install PHP >= 8.4.0"
        exit 1
    fi
    
    # Check Python
    if command -v python &> /dev/null; then
        PYTHON_VERSION=$(python --version)
        print_status "Python found: $PYTHON_VERSION"
    else
        print_error "Python not found. Please install Python >= 3.12.0"
        exit 1
    fi
    
    # Check Composer
    if command -v composer &> /dev/null; then
        COMPOSER_VERSION=$(composer --version)
        print_status "Composer found: $COMPOSER_VERSION"
    else
        print_error "Composer not found. Please install Composer >= 2.6.0"
        exit 1
    fi
    
    # Check MySQL
    if command -v mysql &> /dev/null; then
        print_status "MySQL found"
    else
        print_warning "MySQL command not found. Make sure MySQL server is running"
    fi
    
    # Check Redis
    if command -v redis-cli &> /dev/null; then
        print_status "Redis found"
    else
        print_warning "Redis command not found. Make sure Redis server is running"
    fi
}

# Setup Backend (Laravel)
setup_backend() {
    print_section "Setting up Backend (Laravel)"
    
    cd backend
    
    # Install dependencies
    print_status "Installing PHP dependencies..."
    composer install --optimize-autoloader
    
    # Setup environment
    if [ ! -f .env ]; then
        print_status "Creating .env file..."
        cp .env.example .env
        print_warning "Please configure your .env file before continuing"
        php artisan key:generate
    fi
    
    # Database setup
    print_status "Setting up database..."
    php artisan migrate --force
    php artisan db:seed --force
    
    # Cache optimization
    print_status "Optimizing Laravel..."
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    
    # Start Laravel server
    print_status "Starting Laravel server on port $BACKEND_PORT..."
    nohup php artisan serve --host=0.0.0.0 --port=$BACKEND_PORT > ../logs/backend.log 2>&1 &
    LARAVEL_PID=$!
    echo $LARAVEL_PID > ../pids/backend.pid
    
    cd ..
    print_status "Backend setup completed"
}

# Setup ML Service (Flask)
setup_ml_service() {
    print_section "Setting up ML Service (Flask)"
    
    cd ml-api
    
    # Create virtual environment if not exists
    if [ ! -d "venv" ]; then
        print_status "Creating Python virtual environment..."
        python -m venv venv
    fi
    
    # Activate virtual environment
    source venv/bin/activate
    
    # Install dependencies
    print_status "Installing Python dependencies..."
    pip install -r requirements.txt
    
    # Create models directory
    mkdir -p models
    
    # Start Flask server
    print_status "Starting Flask server on port $ML_API_PORT..."
    nohup python app.py > ../logs/ml-api.log 2>&1 &
    FLASK_PID=$!
    echo $FLASK_PID > ../pids/ml-api.pid
    
    cd ..
    print_status "ML Service setup completed"
}

# Setup Frontend (Next.js)
setup_frontend() {
    print_section "Setting up Frontend (Next.js)"
    
    cd frontend
    
    # Install dependencies
    print_status "Installing Node.js dependencies..."
    npm install
    
    # Setup environment
    if [ ! -f .env.local ]; then
        print_status "Creating .env.local file..."
        cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:$BACKEND_PORT/api
NEXT_PUBLIC_ML_API_URL=http://localhost:$ML_API_PORT
EOF
    fi
    
    # Build Next.js app
    print_status "Building Next.js application..."
    npm run build
    
    # Start Next.js server
    print_status "Starting Next.js server on port $FRONTEND_PORT..."
    nohup npm start -- -p $FRONTEND_PORT > ../logs/frontend.log 2>&1 &
    NEXTJS_PID=$!
    echo $NEXTJS_PID > ../pids/frontend.pid
    
    cd ..
    print_status "Frontend setup completed"
}

# Create necessary directories
create_directories() {
    print_section "Creating necessary directories"
    
    mkdir -p logs
    mkdir -p pids
    mkdir -p uploads
    mkdir -p storage
    
    print_status "Directories created"
}

# Health check
health_check() {
    print_section "Performing health checks"
    
    sleep 5  # Wait for services to start
    
    # Check Backend
    if curl -f http://localhost:$BACKEND_PORT/api/health &> /dev/null; then
        print_status "Backend is healthy"
    else
        print_error "Backend health check failed"
    fi
    
    # Check ML API
    if curl -f http://localhost:$ML_API_PORT/health &> /dev/null; then
        print_status "ML API is healthy"
    else
        print_error "ML API health check failed"
    fi
    
    # Check Frontend
    if curl -f http://localhost:$FRONTEND_PORT &> /dev/null; then
        print_status "Frontend is healthy"
    else
        print_error "Frontend health check failed"
    fi
}

# Display final information
display_info() {
    print_section "Deployment Summary"
    
    echo -e "${GREEN}🎉 Platform Edukasi Literasi Politik deployed successfully!${NC}\n"
    
    echo "📋 Service Information:"
    echo "  Frontend (Next.js):  http://localhost:$FRONTEND_PORT"
    echo "  Backend (Laravel):   http://localhost:$BACKEND_PORT"
    echo "  ML API (Flask):      http://localhost:$ML_API_PORT"
    echo ""
    
    echo "📁 Important Files:"
    echo "  Backend logs:        logs/backend.log"
    echo "  Frontend logs:       logs/frontend.log"
    echo "  ML API logs:         logs/ml-api.log"
    echo "  Process IDs:         pids/"
    echo ""
    
    echo "🔧 Management Commands:"
    echo "  Stop all services:   ./scripts/stop.sh"
    echo "  Restart services:    ./scripts/restart.sh"
    echo "  View logs:           tail -f logs/[service].log"
    echo ""
    
    echo "📚 Quick Links:"
    echo "  Dashboard:           http://localhost:$FRONTEND_PORT/dashboard"
    echo "  Learning Modules:    http://localhost:$FRONTEND_PORT/learning"
    echo "  API Documentation:   http://localhost:$BACKEND_PORT/api/docs"
    echo ""
    
    print_status "All services are running in the background"
    print_warning "Make sure to configure your .env files with proper API keys"
}

# Cleanup function
cleanup() {
    print_section "Cleaning up on exit"
    
    if [ -f pids/backend.pid ]; then
        kill $(cat pids/backend.pid) 2>/dev/null || true
        rm pids/backend.pid
    fi
    
    if [ -f pids/frontend.pid ]; then
        kill $(cat pids/frontend.pid) 2>/dev/null || true
        rm pids/frontend.pid
    fi
    
    if [ -f pids/ml-api.pid ]; then
        kill $(cat pids/ml-api.pid) 2>/dev/null || true
        rm pids/ml-api.pid
    fi
}

# Trap cleanup on script exit
trap cleanup EXIT

# Main deployment process
main() {
    echo -e "${BLUE}"
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║          Platform Edukasi Literasi Politik v1.0.0           ║"
    echo "║                    Deployment Script                         ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
    
    # Parse command line arguments
    SKIP_HEALTH_CHECK=false
    PRODUCTION_MODE=false
    
    while [[ $# -gt 0 ]]; do
        case $1 in
            --skip-health-check)
                SKIP_HEALTH_CHECK=true
                shift
                ;;
            --production)
                PRODUCTION_MODE=true
                shift
                ;;
            --help)
                echo "Usage: $0 [OPTIONS]"
                echo ""
                echo "Options:"
                echo "  --skip-health-check    Skip health checks after deployment"
                echo "  --production          Deploy in production mode"
                echo "  --help                Show this help message"
                exit 0
                ;;
            *)
                print_error "Unknown option: $1"
                exit 1
                ;;
        esac
    done
    
    if [ "$PRODUCTION_MODE" = true ]; then
        print_warning "Production mode deployment"
        export APP_ENV=production
        export NODE_ENV=production
    fi
    
    # Execute deployment steps
    check_prerequisites
    create_directories
    setup_backend
    setup_ml_service
    setup_frontend
    
    if [ "$SKIP_HEALTH_CHECK" = false ]; then
        health_check
    fi
    
    display_info
}

# Run main function with all arguments
main "$@"
