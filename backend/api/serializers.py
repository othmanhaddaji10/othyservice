"""
Serializers for API views.
"""
from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User, Service, Order, Review


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model."""
    
    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'role', 'date_joined']
        read_only_fields = ['id', 'date_joined']


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration."""
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)
    
    class Meta:
        model = User
        fields = ['name', 'email', 'password', 'password2', 'role']
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            name=validated_data['name'],
            role=validated_data.get('role', 'client')
        )
        return user


class ServiceSerializer(serializers.ModelSerializer):
    """Serializer for Service model."""
    provider_name = serializers.CharField(source='provider.name', read_only=True)
    provider_email = serializers.CharField(source='provider.email', read_only=True)
    average_rating = serializers.SerializerMethodField()
    total_reviews = serializers.SerializerMethodField()
    
    class Meta:
        model = Service
        fields = [
            'id', 'provider', 'provider_name', 'provider_email', 'title', 
            'description', 'category', 'city', 'price', 'image_url', 
            'created_at', 'average_rating', 'total_reviews'
        ]
        read_only_fields = ['id', 'created_at', 'provider']
    
    def get_average_rating(self, obj):
        """Calculate average rating for the service."""
        reviews = obj.reviews.all()
        if reviews.exists():
            return round(sum(r.rating for r in reviews) / reviews.count(), 2)
        return None
    
    def get_total_reviews(self, obj):
        """Get total number of reviews."""
        return obj.reviews.count()


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for Order model."""
    client_name = serializers.CharField(source='client.name', read_only=True)
    service_title = serializers.CharField(source='service.title', read_only=True)
    service_price = serializers.DecimalField(source='service.price', max_digits=10, decimal_places=2, read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'client', 'client_name', 'service', 'service_title', 
            'service_price', 'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'client']
    
    def create(self, validated_data):
        """Create order with client from request user."""
        validated_data['client'] = self.context['request'].user
        return super().create(validated_data)


class ReviewSerializer(serializers.ModelSerializer):
    """Serializer for Review model."""
    client_name = serializers.CharField(source='client.name', read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'service', 'client', 'client_name', 'rating', 'comment', 'created_at']
        read_only_fields = ['id', 'created_at', 'client']
    
    def create(self, validated_data):
        """Create review with client from request user."""
        validated_data['client'] = self.context['request'].user
        return super().create(validated_data)



