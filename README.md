# Othy Service - Full-Stack Service Platform

A complete full-stack web application for buying and selling services. Built with Django (Backend API), MySQL (Database), and modern frontend technologies.

## 🚀 Features

### User Roles
- **Client**: Browse and purchase services
- **Service Provider**: Create, manage services, and handle orders

### Client Features
- ✅ Browse services with search and filters
- ✅ View service details with reviews
- ✅ Request services (create orders)
- ✅ View order history
- ✅ Write reviews and ratings
- ✅ User profile management

### Provider Features
- ✅ Dashboard with statistics
- ✅ Create, edit, and delete services
- ✅ Manage orders (accept, complete, cancel)
- ✅ View all orders for their services

## 🛠️ Tech Stack

- **Backend**: Django 4.2 + Django REST Framework
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)
- **UI Framework**: TailwindCSS
- **Icons**: Font Awesome

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Python 3.8 or higher
- MySQL Server 5.7 or higher
- pip (Python package manager)
- Node.js (optional, for any future frontend build tools)

## 🔧 Installation & Setup

### 1. Clone or Download the Project

```bash
cd othy
```

### 2. Database Setup

#### Create MySQL Database

1. Open MySQL command line or MySQL Workbench
2. Run the schema file:

```bash
mysql -u root -p < database/schema.sql
```

Or manually:
```sql
CREATE DATABASE othy_service CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Update Database Settings

Edit `backend/othy_service/settings.py` and update the database configuration:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'othy_service',
        'USER': 'root',  # Change if needed
        'PASSWORD': '',  # Add your MySQL password
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

### 3. Backend Setup

#### Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

**Note**: If `mysqlclient` installation fails on Windows, you may need to:
- Install MySQL Connector/C or use `pip install mysqlclient` with pre-built wheels
- Alternatively, use `pip install pymysql` and update settings.py to use PyMySQL

#### Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

#### Create Superuser (Optional)

```bash
python manage.py createsuperuser
```

#### Load Seed Data (Optional)

```bash
python api/seed_data.py
```

This will create sample users, services, orders, and reviews for testing.

**Test Credentials:**
- Client: `john@example.com` / `password123`
- Provider: `tech@example.com` / `password123`

#### Start Django Server

```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

### 4. Frontend Setup

The frontend is static HTML/CSS/JS, so no build process is required. However, you need to serve it properly.

#### Option 1: Using Python Simple HTTP Server

```bash
cd frontend
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

#### Option 2: Using Node.js http-server

```bash
cd frontend
npx http-server -p 8080
```

#### Option 3: Using Django to Serve Static Files

You can also configure Django to serve the frontend files, but for development, the above methods work fine.

### 5. Configure API URL (if needed)

If your backend runs on a different port, update the API URL in `frontend/js/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

## 📁 Project Structure

```
othy/
├── backend/                 # Django backend
│   ├── othy_service/        # Django project settings
│   │   ├── settings.py     # Django configuration
│   │   ├── urls.py         # Main URL routing
│   │   └── ...
│   ├── api/                # API application
│   │   ├── models.py       # Database models
│   │   ├── views.py        # API views
│   │   ├── serializers.py  # Data serializers
│   │   ├── urls.py         # API URL routing
│   │   ├── seed_data.py    # Seed data script
│   │   └── ...
│   ├── manage.py
│   └── requirements.txt
├── frontend/               # Frontend application
│   ├── index.html          # Home page
│   ├── services.html       # Services list
│   ├── service-detail.html # Service details
│   ├── profile.html        # User profile
│   ├── dashboard.html      # Provider dashboard
│   ├── add-service.html    # Add service form
│   ├── edit-service.html   # Edit service form
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── js/                 # JavaScript files
│   │   ├── api.js          # API utilities
│   │   ├── auth.js         # Authentication
│   │   ├── components.js   # Reusable components
│   │   └── ...
│   └── css/                # Stylesheets
│       └── style.css
├── database/               # Database files
│   └── schema.sql          # Database schema
└── README.md               # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login user
- `POST /api/auth/logout/` - Logout user

### Services
- `GET /api/services/` - List all services (with filters)
- `GET /api/services/:id/` - Get service details
- `POST /api/services/` - Create service (provider only)
- `PUT /api/services/:id/` - Update service (provider only)
- `DELETE /api/services/:id/` - Delete service (provider only)
- `GET /api/services/:id/reviews/` - Get service reviews

### Orders
- `POST /api/orders/` - Create order (client only)
- `GET /api/orders/provider/` - Get provider orders
- `GET /api/orders/client/` - Get client orders
- `PUT /api/orders/:id/status/` - Update order status (provider only)

### Reviews
- `POST /api/reviews/` - Create review (client only)
- `GET /api/reviews/?service_id=:id` - Get reviews for service

### Profile
- `GET /api/profile/` - Get current user profile
- `PUT /api/profile/` - Update user profile

## 🎨 UI Features

- Modern blue and white color scheme
- Fully responsive design (mobile, tablet, desktop)
- Clean and intuitive user interface
- Reusable components (Navbar, Footer, ServiceCard, etc.)
- Search and filter functionality
- Pagination for service lists

## 🧪 Testing

### Test the Application

1. **Register as Client:**
   - Go to Register page
   - Select "Buy Services"
   - Create account and login

2. **Register as Provider:**
   - Go to Register page
   - Select "Provide Services"
   - Create account and login

3. **As Provider:**
   - Go to Dashboard
   - Add a new service
   - View and manage orders

4. **As Client:**
   - Browse services on home page
   - Search and filter services
   - View service details
   - Request a service
   - Write reviews

## 🐛 Troubleshooting

### MySQL Connection Issues

If you get MySQL connection errors:
1. Ensure MySQL server is running
2. Check database credentials in `settings.py`
3. Verify database exists: `SHOW DATABASES;`

### CORS Errors

If you see CORS errors in browser console:
- Ensure `corsheaders` is installed
- Check `CORS_ALLOWED_ORIGINS` in `settings.py`
- For development, `CORS_ALLOW_ALL_ORIGINS = True` is set

### JWT Token Issues

If authentication fails:
- Check token expiration (default: 1 day)
- Ensure tokens are stored in localStorage
- Clear browser cache and try again

### Image Upload Issues

Currently, image uploads use URL fields. For file uploads:
- Configure `MEDIA_ROOT` and `MEDIA_URL` in settings
- Update frontend to use FormData for file uploads
- Install and configure a file storage backend (e.g., django-storages)

## 📝 Notes

- The application uses JWT for authentication
- Passwords are hashed using Django's password hashers
- All API endpoints require authentication except service listing and details
- Image uploads currently use URL fields (can be extended to file uploads)
- The frontend uses TailwindCSS via CDN (no build process needed)

## 🚀 Deployment

For production deployment:

1. Set `DEBUG = False` in settings.py
2. Update `SECRET_KEY` with a secure random key
3. Configure proper database credentials
4. Set up proper CORS origins
5. Use a production web server (e.g., Gunicorn + Nginx)
6. Serve static files properly
7. Use environment variables for sensitive data
8. Enable HTTPS

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Development

### Adding New Features

1. Backend: Add models, views, serializers in `api/` app
2. Frontend: Add pages and JavaScript in `frontend/` directory
3. Update API endpoints in `api/urls.py`
4. Test thoroughly before deployment

### Code Style

- Follow PEP 8 for Python code
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and small

---

**Happy Coding! 🎉**

For issues or questions, please check the code comments or refer to Django/MySQL documentation.



