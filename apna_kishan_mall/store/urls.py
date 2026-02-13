from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),

    path('products/', views.product_list, name='product_list'),
    path('category/seeds/', views.seeds_category, name='seeds'),
    path('category/fertilizers/', views.fertilizers_category, name='fertilizers'),
    path('category/crop-protection/', views.crop_protection_category, name='crop_protection'),
    path('category/equipment/', views.equipment_category, name='equipment'),
    path('category/irrigation/', views.irrigation_category, name='irrigation'),
    path('category/animal-care/', views.animal_care_category, name='animal_care'),
    
    path('product/<int:product_id>/', views.product_detail, name='product_detail'),
    path('add-to-cart/<int:product_id>/', views.add_to_cart, name='add_to_cart'),
    path('remove-from-cart/<int:product_id>/', views.remove_from_cart, name='remove_from_cart'),
    path('update-cart/<int:product_id>/', views.update_cart, name='update_cart'),
    path('cart/', views.cart_view, name='cart_view'),
    path('api/cart-count/', views.get_cart_count, name='get_cart_count'),
    
    # Wishlist URLs
    path('wishlist/', views.wishlist_view, name='wishlist_view'),
    path('add-to-wishlist/<int:product_id>/', views.add_to_wishlist, name='add_to_wishlist'),
    path('remove-from-wishlist/<int:product_id>/', views.remove_from_wishlist, name='remove_from_wishlist'),
    path('toggle-wishlist/<int:product_id>/', views.toggle_wishlist, name='toggle_wishlist'),
    path('api/wishlist-count/', views.get_wishlist_count, name='get_wishlist_count'),
    path('api/featured-products/', views.get_featured_products, name='get_featured_products'),
    
    # Authentication URLs
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('logout/', views.logout_view, name='logout'),
]







