#!/bin/bash
# Apna Kishan Mall - Quick Setup Script

echo "=================================="
echo "Apna Kishan Mall - Setup Script"
echo "=================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null
then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

echo "✅ Python found: $(python3 --version)"
echo ""

# Install dependencies
echo "📦 Installing Python packages..."
python3 -m pip install -r requirements.txt
echo "✅ Packages installed!"
echo ""

# Run migrations
echo "🗄️  Running database migrations..."
python3 manage.py makemigrations
python3 manage.py migrate
echo "✅ Migrations completed!"
echo ""

# Create superuser
echo "👤 Creating superuser account..."
echo "Please enter the following information:"
python3 manage.py createsuperuser
echo "✅ Superuser created!"
echo ""

# Load sample data
echo "📦 Loading sample products..."
python3 manage.py populate_products
echo "✅ Sample data loaded!"
echo ""

echo "=================================="
echo "✅ Setup Complete!"
echo "=================================="
echo ""
echo "To start the server, run:"
echo "  python3 manage.py runserver"
echo ""
echo "Then visit:"
echo "  Website: http://localhost:8000"
echo "  Admin:   http://localhost:8000/admin"
echo ""
