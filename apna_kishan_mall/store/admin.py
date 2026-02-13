from django.contrib import admin
from .models import Product, Customer, ProductImage, Wishlist

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ('image', 'alt_text', 'is_primary', 'order')

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'stock', 'created_at')
    search_fields = ('name', 'category', 'sku')
    list_filter = ('category', 'created_at')
    fieldsets = (
        ('Basic Info', {'fields': ('name', 'sku', 'category', 'price', 'stock')}),
        ('Descriptions', {'fields': ('description', 'long_description')}),
        ('Features', {'fields': ('features',)}),
        ('Media', {'fields': ('image',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )
    readonly_fields = ('created_at', 'updated_at')
    inlines = [ProductImageInline]


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ('product', 'is_primary', 'order', 'created_at')
    list_filter = ('product', 'is_primary', 'created_at')
    search_fields = ('product__name', 'alt_text')
    ordering = ('product', 'order')


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'phone', 'is_active', 'created_at')
    search_fields = ('first_name', 'last_name', 'email', 'phone')
    list_filter = ('is_active', 'created_at')
    readonly_fields = ('created_at', 'updated_at')
    fieldsets = (
        ('Personal Info', {'fields': ('first_name', 'last_name', 'email', 'phone')}),
        ('Address', {'fields': ('address', 'city', 'state', 'pincode')}),
        ('Security', {'fields': ('password', 'is_active')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )


@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):
    list_display = ('customer', 'product_count', 'updated_at')
    search_fields = ('customer__email', 'customer__first_name', 'customer__last_name')
    list_filter = ('updated_at', 'created_at')
    readonly_fields = ('created_at', 'updated_at')
    filter_horizontal = ('products',)

    def product_count(self, obj):
        return obj.products.count()
    product_count.short_description = 'Products in Wishlist'