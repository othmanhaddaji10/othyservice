# Quick Start Guide - Othy Service

## 🚀 Fast Setup (5 minutes)

### Step 1: Database Setup
```bash
# Create database
mysql -u root -p < database/schema.sql
```

### Step 2: Backend Setup
```bash
cd backend
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python api/seed_data.py
python manage.py runserver
```

### Step 3: Frontend Setup
```bash
# In a new terminal
cd frontend
python -m http.server 8080
```

### Step 4: Access Application
- Frontend: http://localhost:8080
- Backend API: http://localhost:8000/api/

## 🧪 Test Credentials

**Client Account:**
- Email: `john@example.com`
- Password: `password123`

**Provider Account:**
- Email: `tech@example.com`
- Password: `password123`

## 📝 Important Notes

1. **Database Configuration**: Update `backend/othy_service/settings.py` with your MySQL credentials
2. **CORS**: Already configured for development
3. **JWT Tokens**: Stored in browser localStorage
4. **Images**: Currently using URL fields (can be extended to file uploads)

## 🔧 Troubleshooting

**MySQL Connection Error:**
- Check MySQL is running
- Verify credentials in settings.py
- Ensure database `othy_service` exists

**CORS Errors:**
- Backend must be running on port 8000
- Frontend can run on any port (default 8080)

**Module Not Found:**
- Ensure you're in the `backend` directory
- Run `pip install -r requirements.txt` again

## 📚 Next Steps

1. Register a new account
2. Browse services as a client
3. Create services as a provider
4. Test the full workflow!

For detailed documentation, see [README.md](README.md)



