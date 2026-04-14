#!/bin/bash
# Othy Service Setup Script
# This script helps set up the project

echo "🚀 Othy Service Setup"
echo "===================="
echo ""

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

echo "✅ Python found: $(python3 --version)"

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo "⚠️  MySQL client not found. Please ensure MySQL is installed."
    echo "   You'll need to create the database manually."
else
    echo "✅ MySQL client found"
fi

echo ""
echo "📦 Installing Python dependencies..."
cd backend
pip install -r requirements.txt

echo ""
echo "📊 Setting up database..."
echo "Please enter your MySQL root password:"
read -s MYSQL_PASSWORD

if [ -z "$MYSQL_PASSWORD" ]; then
    mysql -u root < ../database/schema.sql
else
    mysql -u root -p$MYSQL_PASSWORD < ../database/schema.sql
fi

echo ""
echo "🔄 Running migrations..."
python manage.py makemigrations
python manage.py migrate

echo ""
echo "🌱 Loading seed data..."
python api/seed_data.py

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the server:"
echo "  cd backend"
echo "  python manage.py runserver"
echo ""
echo "Then open frontend/index.html in your browser or serve it with:"
echo "  cd frontend"
echo "  python -m http.server 8080"

