"""
Admin configuration for API models.
"""
from django.contrib import admin
from .models import User, Service, Order, Review


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'email', 'role', 'is_active', 'date_joined']
    list_filter = ['role', 'is_active']
    search_fields = ['name', 'email']


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'provider', 'category', 'city', 'price', 'created_at']
    list_filter = ['category', 'city', 'created_at']
    search_fields = ['title', 'description', 'provider__name']


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'client', 'service', 'status', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['client__name', 'service__title']


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['id', 'service', 'client', 'rating', 'created_at']
    list_filter = ['rating', 'created_at']
    search_fields = ['service__title', 'client__name', 'comment']



