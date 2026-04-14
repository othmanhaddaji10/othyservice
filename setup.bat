@echo off
REM Othy Service Setup Script for Windows

echo 🚀 Othy Service Setup
echo ====================
echo.

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    exit /b 1
)

echo ✅ Python found
python --version

echo.
echo 📦 Installing Python dependencies...
cd backend
pip install -r requirements.txt

echo.
echo 📊 Database Setup
echo Please create the database manually:
echo   1. Open MySQL command line or MySQL Workbench
echo   2. Run: database\schema.sql
echo   3. Update database credentials in backend\othy_service\settings.py
echo.

echo 🔄 Running migrations...
python manage.py makemigrations
python manage.py migrate

echo.
echo 🌱 Loading seed data...
python api\seed_data.py

echo.
echo ✅ Setup complete!
echo.
echo To start the server:
echo   cd backend
echo   python manage.py runserver
echo.
echo Then open frontend\index.html in your browser or serve it with:
echo   cd frontend
echo   python -m http.server 8080

pause



