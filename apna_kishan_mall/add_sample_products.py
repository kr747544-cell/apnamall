#!/usr/bin/env python
"""
Quick script to add sample product data with images.
Run this in Django shell or as management command.

Usage:
    python manage.py shell < add_sample_products.py
"""

from store.models import Product, ProductImage
import os

# Sample products with features
products_data = [
    {
        'name': 'Premium Hybrid Wheat Seeds',
        'category': 'Seeds',
        'price': 450,
        'stock': 156,
        'sku': 'SEED-WHEAT-001',
        'description': 'High-yield hybrid wheat seeds for maximum productivity',
        'long_description': '''Our premium hybrid wheat seeds are scientifically developed to provide maximum yield 
        with minimal input. These seeds are resistant to common pests and diseases, making them ideal for 
        sustainable farming. They thrive in diverse soil conditions and provide consistent results year after year.''',
        'features': 'High yield variety, Pest resistant, Long shelf life, Suitable for all soil types, Extended growing season'
    },
    {
        'name': 'Organic Compost Mix',
        'category': 'Fertilizers',
        'price': 599,
        'stock': 243,
        'sku': 'FERT-ORG-001',
        'description': '100% organic fertilizer for all crops - safe for soil and environment',
        'long_description': '''Our organic compost is made from carefully selected natural ingredients without any 
        chemical additives. It enriches your soil with essential nutrients while improving soil structure and water retention. 
        Perfect for organic farming and environmentally conscious gardeners.''',
        'features': '100% Organic, No chemicals, Improves soil structure, Rich in nutrients, Eco-friendly'
    },
    {
        'name': 'Drip Irrigation Kit',
        'category': 'Irrigation',
        'price': 1299,
        'stock': 87,
        'sku': 'IRRI-KIT-001',
        'description': 'Complete drip system for efficient water management and water conservation',
        'long_description': '''This complete drip irrigation kit includes all necessary components for easy installation 
        and maintenance. It reduces water usage by up to 60% while improving crop yield. The system is durable, 
        easy to maintain, and suitable for all types of crops.''',
        'features': 'Water efficient, Reduces usage by 60%, Easy installation, Durable materials, Cost-effective'
    },
]

def add_sample_products():
    print("Adding sample products...")
    
    for product_data in products_data:
        features = product_data.pop('features')
        
        product, created = Product.objects.get_or_create(
            sku=product_data['sku'],
            defaults=product_data
        )
        
        # Update features
        product.features = features
        product.save()
        
        if created:
            print(f"✅ Created: {product.name}")
        else:
            print(f"✓ Updated: {product.name}")

if __name__ == '__main__':
    add_sample_products()
    print("\n✨ Sample products added successfully!")
    print("Go to /admin/store/product/ to add images to products")
