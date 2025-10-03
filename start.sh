#!/bin/bash

# 🚀 Nursing Education App - Quick Start Script

echo "🏥 Starting Nursing Education App..."
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo -e "${RED}❌ PNPM is not installed${NC}"
    echo "Install it with: npm install -g pnpm"
    exit 1
fi

# Add PostgreSQL to PATH
export PATH="/opt/homebrew/Cellar/postgresql@15/15.14/bin:$PATH"

# Check if PostgreSQL is running
if ! command -v psql &> /dev/null; then
    echo -e "${RED}❌ PostgreSQL is not installed${NC}"
    echo "Install it first, then run this script again"
    exit 1
fi

# Check if backend/.env exists
if [ ! -f backend/.env ]; then
    echo -e "${BLUE}📝 Creating backend/.env from template...${NC}"
    cp backend/.env.example backend/.env
    echo -e "${RED}⚠️  Please edit backend/.env with your database credentials and Groq API key${NC}"
    echo "Then run this script again."
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ] || [ ! -d "backend/node_modules" ] || [ ! -d "Lea/node_modules" ]; then
    echo -e "${BLUE}📦 Installing dependencies...${NC}"
    pnpm install
fi

# Check if database is migrated
if [ ! -d "backend/node_modules/.prisma" ]; then
    echo -e "${BLUE}🗄️  Setting up database...${NC}"
    cd backend
    pnpm db:migrate
    pnpm db:seed
    cd ..
fi

echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo -e "${BLUE}Starting services...${NC}"
echo ""

# Start backend in background
echo "🔧 Starting backend server..."
cd backend
pnpm dev > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 3

# Check if backend is running
if ps -p $BACKEND_PID > /dev/null; then
    echo -e "${GREEN}✅ Backend running on http://localhost:3000${NC}"
else
    echo -e "${RED}❌ Backend failed to start. Check backend.log for errors${NC}"
    exit 1
fi

# Start frontend
echo ""
echo "📱 Starting Expo dev server..."
echo -e "${BLUE}Scan the QR code with Expo Go app${NC}"
echo ""
cd Lea
pnpm start

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT


