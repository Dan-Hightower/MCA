#!/bin/bash
# Simple script to start a local web server for the Patagonian Adventure website

echo "🌄 Starting Patagonian Adventure Website Server..."
echo ""
echo "The website will be available at:"
echo "  http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Check for Python 3
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000
# Fallback to Python 2
elif command -v python &> /dev/null; then
    python -m SimpleHTTPServer 8000
else
    echo "Python not found. Please install Python or use another method."
    exit 1
fi

