"""
Seed data script for Othy Service.
Run this script to populate the database with sample data.
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'othy_service.settings')
django.setup()

from api.models import User, Service, Order, Review
from django.contrib.auth.hashers import make_password

def create_seed_data():
    """Create sample data for testing."""
    
    print("Creating seed data...")
    
    # Create sample users
    clients = []
    providers = []
    
    # Create clients
    client_data = [
        {'name': 'John Doe', 'email': 'john@example.com', 'password': 'password123'},
        {'name': 'Jane Smith', 'email': 'jane@example.com', 'password': 'password123'},
        {'name': 'Mike Johnson', 'email': 'mike@example.com', 'password': 'password123'},
        {'name': 'Sarah Williams', 'email': 'sarah@example.com', 'password': 'password123'},
    ]
    
    for data in client_data:
        user, created = User.objects.get_or_create(
            email=data['email'],
            defaults={
                'name': data['name'],
                'password': make_password(data['password']),
                'role': 'client'
            }
        )
        if created:
            clients.append(user)
            print(f"Created client: {user.name}")
    
    # Create providers
    provider_data = [
        {'name': 'Tech Solutions Inc', 'email': 'tech@example.com', 'password': 'password123'},
        {'name': 'Design Studio Pro', 'email': 'design@example.com', 'password': 'password123'},
        {'name': 'Marketing Experts', 'email': 'marketing@example.com', 'password': 'password123'},
        {'name': 'Consulting Group', 'email': 'consulting@example.com', 'password': 'password123'},
        {'name': 'Web Dev Masters', 'email': 'webdev@example.com', 'password': 'password123'},
    ]
    
    for data in provider_data:
        user, created = User.objects.get_or_create(
            email=data['email'],
            defaults={
                'name': data['name'],
                'password': make_password(data['password']),
                'role': 'provider'
            }
        )
        if created:
            providers.append(user)
            print(f"Created provider: {user.name}")
    
    # Create services
    services_data = [
        {
            'provider': providers[0] if providers else None,
            'title': 'Website Development',
            'description': 'Professional website development using modern technologies. Responsive design, SEO optimized, and fast loading.',
            'category': 'development',
            'city': 'New York',
            'price': 1500.00
        },
        {
            'provider': providers[0] if providers else None,
            'title': 'Mobile App Development',
            'description': 'Native iOS and Android app development. Cross-platform solutions available.',
            'category': 'development',
            'city': 'New York',
            'price': 3000.00
        },
        {
            'provider': providers[1] if len(providers) > 1 else None,
            'title': 'Logo Design',
            'description': 'Professional logo design with multiple revisions. Vector format included.',
            'category': 'design',
            'city': 'Los Angeles',
            'price': 299.00
        },
        {
            'provider': providers[1] if len(providers) > 1 else None,
            'title': 'Brand Identity Package',
            'description': 'Complete brand identity including logo, color palette, typography, and style guide.',
            'category': 'design',
            'city': 'Los Angeles',
            'price': 999.00
        },
        {
            'provider': providers[2] if len(providers) > 2 else None,
            'title': 'Social Media Management',
            'description': 'Monthly social media management for all major platforms. Content creation and engagement.',
            'category': 'marketing',
            'city': 'Chicago',
            'price': 799.00
        },
        {
            'provider': providers[2] if len(providers) > 2 else None,
            'title': 'SEO Optimization',
            'description': 'Complete SEO audit and optimization. Keyword research and on-page optimization.',
            'category': 'marketing',
            'city': 'Chicago',
            'price': 599.00
        },
        {
            'provider': providers[3] if len(providers) > 3 else None,
            'title': 'Business Consulting',
            'description': 'Strategic business consulting. Market analysis and growth strategies.',
            'category': 'consulting',
            'city': 'San Francisco',
            'price': 2000.00
        },
        {
            'provider': providers[3] if len(providers) > 3 else None,
            'title': 'Financial Planning',
            'description': 'Personal and business financial planning services. Investment strategies.',
            'category': 'consulting',
            'city': 'San Francisco',
            'price': 1500.00
        },
        {
            'provider': providers[4] if len(providers) > 4 else None,
            'title': 'E-commerce Development',
            'description': 'Full e-commerce solution with payment integration and inventory management.',
            'category': 'development',
            'city': 'Seattle',
            'price': 2500.00
        },
        {
            'provider': providers[4] if len(providers) > 4 else None,
            'title': 'WordPress Customization',
            'description': 'Custom WordPress themes and plugins. Performance optimization.',
            'category': 'development',
            'city': 'Seattle',
            'price': 899.00
        },
        {
            'provider': providers[0] if providers else None,
            'title': 'UI/UX Design',
            'description': 'User interface and user experience design. Prototyping and wireframing.',
            'category': 'design',
            'city': 'New York',
            'price': 1200.00
        },
        {
            'provider': providers[1] if len(providers) > 1 else None,
            'title': 'Print Design',
            'description': 'Business cards, flyers, brochures, and other print materials.',
            'category': 'design',
            'city': 'Los Angeles',
            'price': 199.00
        },
    ]
    
    services = []
    for data in services_data:
        if data['provider']:
            service, created = Service.objects.get_or_create(
                provider=data['provider'],
                title=data['title'],
                defaults=data
            )
            if created:
                services.append(service)
                print(f"Created service: {service.title}")
    
    # Create orders
    if services and clients:
        orders_data = [
            {'client': clients[0], 'service': services[0], 'status': 'accepted'},
            {'client': clients[1], 'service': services[1], 'status': 'pending'},
            {'client': clients[2], 'service': services[2], 'status': 'completed'},
            {'client': clients[0], 'service': services[3], 'status': 'accepted'},
            {'client': clients[3], 'service': services[4], 'status': 'pending'},
        ]
        
        for data in orders_data:
            order, created = Order.objects.get_or_create(
                client=data['client'],
                service=data['service'],
                defaults={'status': data['status']}
            )
            if created:
                print(f"Created order: {order.id}")
    
    # Create reviews
    if services and clients:
        reviews_data = [
            {'service': services[0], 'client': clients[0], 'rating': 5, 'comment': 'Excellent work! Very professional.'},
            {'service': services[2], 'client': clients[2], 'rating': 4, 'comment': 'Great design, fast delivery.'},
            {'service': services[3], 'client': clients[0], 'rating': 5, 'comment': 'Amazing brand identity package!'},
        ]
        
        for data in reviews_data:
            review, created = Review.objects.get_or_create(
                service=data['service'],
                client=data['client'],
                defaults=data
            )
            if created:
                print(f"Created review: {review.rating} stars")
    
    print("\nSeed data created successfully!")
    print(f"\nSummary:")
    print(f"- Clients: {len(clients)}")
    print(f"- Providers: {len(providers)}")
    print(f"- Services: {len(services)}")
    print(f"- Orders: {Order.objects.count()}")
    print(f"- Reviews: {Review.objects.count()}")
    print(f"\nTest credentials:")
    print(f"Client: john@example.com / password123")
    print(f"Provider: tech@example.com / password123")

if __name__ == '__main__':
    create_seed_data()



