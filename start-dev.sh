#!/bin/bash

echo "🚀 Starting Restroworks Development Servers..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   brew services start mongodb-community"
    echo "   or"
    echo "   mongod --config /usr/local/etc/mongod.conf"
    echo ""
    echo "Continuing anyway (backend will fail if MongoDB is not available)..."
fi

# Start backend in background
echo "📦 Starting PayloadCMS backend..."
cd backend
node payload-server.js &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 5

# Start frontend
echo "🌐 Starting Next.js frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Development servers started!"
echo "   Frontend: http://localhost:3000"
echo "   PayloadCMS API: http://localhost:3001"
echo "   Admin Collections: http://localhost:3001/api/admin/collections"
echo "   Health Check: http://localhost:3001/health"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user to stop
wait

# Cleanup on exit
kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
