from .models import Product, Customer, Wishlist
from .forms import CustomerLoginForm, CustomerRegistrationForm
from django.shortcuts import render, get_object_or_404
from django.shortcuts import redirect
from django.http import JsonResponse
from django.contrib import messages

def home(request):
    # Get actual products from database for featured products
    featured_products = Product.objects.all()[:8]  # Get first 8 products
    return render(request, 'index.html', {'featured_products': featured_products})

def product_list(request):
    products = Product.objects.all()
    return render(request, 'store/product_list.html', {'products': products})

def seeds_category(request):
    products = Product.objects.filter(category='Seeds')
    return render(request, 'store/category/seeds.html', {'products': products, 'category': 'Seeds', 'icon': '🌱'})

def fertilizers_category(request):
    products = Product.objects.filter(category='Fertilizers')
    return render(request, 'store/category/fertilizers.html', {'products': products, 'category': 'Fertilizers', 'icon': '🧪'})

def crop_protection_category(request):
    products = Product.objects.filter(category='Crop Protection')
    return render(request, 'store/category/crop_protection.html', {'products': products, 'category': 'Crop Protection', 'icon': '🛡️'})

def equipment_category(request):
    products = Product.objects.filter(category='Equipment')
    return render(request, 'store/category/equipment.html', {'products': products, 'category': 'Equipment', 'icon': '⚙️'})

def irrigation_category(request):
    products = Product.objects.filter(category='Irrigation')
    return render(request, 'store/category/irrigation.html', {'products': products, 'category': 'Irrigation', 'icon': '💧'})

def animal_care_category(request):
    products = Product.objects.filter(category='Animal Care')
    return render(request, 'store/category/animal_care.html', {'products': products, 'category': 'Animal Care', 'icon': '🐄'})

def product_detail(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    
    # Split features if they exist
    product.features_list = []
    if product.features:
        product.features_list = [f.strip() for f in product.features.split(',')]
    
    return render(request, 'store/product_detail.html', {'product': product})

def add_to_cart(request, product_id):
    cart = request.session.get('cart', {})
    product = get_object_or_404(Product, id=product_id)

    if str(product_id) in cart:
        cart[str(product_id)] += 1
    else:
        cart[str(product_id)] = 1

    request.session['cart'] = cart
    request.session.modified = True
    return redirect('cart_view')

def remove_from_cart(request, product_id):
    cart = request.session.get('cart', {})
    
    if str(product_id) in cart:
        del cart[str(product_id)]
        request.session['cart'] = cart
        request.session.modified = True
    
    return redirect('cart_view')

def update_cart(request, product_id):
    if request.method == 'POST':
        quantity = int(request.POST.get('quantity', 1))
        cart = request.session.get('cart', {})
        
        if quantity > 0:
            cart[str(product_id)] = quantity
        elif str(product_id) in cart:
            del cart[str(product_id)]
        
        request.session['cart'] = cart
        request.session.modified = True
    
    return redirect('cart_view')

def get_cart_count(request):
    """API endpoint to get current cart count"""
    cart = request.session.get('cart', {})
    count = sum(cart.values())
    return JsonResponse({'count': count})

def cart_view(request):
    cart = request.session.get('cart', {})
    products = []
    total = 0

    for product_id, quantity in cart.items():
        try:
            product = Product.objects.get(id=product_id)
            product.quantity = quantity
            product.subtotal = product.price * quantity
            total += product.subtotal
            products.append(product)
        except Product.DoesNotExist:
            # Remove deleted products from cart
            del cart[str(product_id)]
            request.session['cart'] = cart
            request.session.modified = True

    # Calculate tax (5%)
    tax_amount = round(total * 0.05)
    final_total = total + tax_amount

    return render(request, 'store/cart.html', {
        'products': products,
        'total': total,
        'tax_amount': tax_amount,
        'final_total': final_total,
        'cart_count': sum(cart.values())
    })


def login_view(request):
    """Handle customer login"""
    if request.session.get('customer_id'):
        return redirect('home')
    
    if request.method == 'POST':
        form = CustomerLoginForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            password = form.cleaned_data['password']
            
            try:
                customer = Customer.objects.get(email=email)
                if customer.check_password(password) and customer.is_active:
                    # Set session
                    request.session['customer_id'] = customer.id
                    request.session['customer_name'] = customer.first_name
                    if form.cleaned_data.get('remember_me'):
                        request.session.set_expiry(30 * 24 * 60 * 60)  # 30 days
                    
                    messages.success(request, f'Welcome back, {customer.first_name}!')
                    next_page = request.GET.get('next', 'home')
                    return redirect(next_page)
                else:
                    messages.error(request, 'Invalid email or password.')
            except Customer.DoesNotExist:
                messages.error(request, 'Invalid email or password.')
    else:
        form = CustomerLoginForm()
    
    return render(request, 'store/login.html', {'form': form})


def register_view(request):
    """Handle customer registration"""
    if request.session.get('customer_id'):
        return redirect('home')
    
    if request.method == 'POST':
        form = CustomerRegistrationForm(request.POST)
        if form.is_valid():
            customer = form.save()
            # Auto-login after registration
            request.session['customer_id'] = customer.id
            request.session['customer_name'] = customer.first_name
            messages.success(request, f'Account created successfully! Welcome, {customer.first_name}!')
            return redirect('home')
        else:
            for field, errors in form.errors.items():
                for error in errors:
                    messages.error(request, f'{field}: {error}')
    else:
        form = CustomerRegistrationForm()
    
    return render(request, 'store/register.html', {'form': form})


def logout_view(request):
    """Handle customer logout"""
    if 'customer_id' in request.session:
        del request.session['customer_id']
    if 'customer_name' in request.session:
        del request.session['customer_name']
    messages.success(request, 'You have been logged out successfully.')
    return redirect('home')


def add_to_wishlist(request, product_id):
    """Add product to wishlist using session"""
    wishlist = request.session.get('wishlist', [])
    product = get_object_or_404(Product, id=product_id)
    
    if product_id not in wishlist:
        wishlist.append(product_id)
        request.session['wishlist'] = wishlist
        request.session.modified = True
        
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({'status': 'success', 'message': f'{product.name} added to wishlist!'})
        messages.success(request, f'{product.name} added to wishlist!')
    else:
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({'status': 'info', 'message': f'{product.name} is already in your wishlist!'})
        messages.info(request, f'{product.name} is already in your wishlist!')
    
    return redirect('wishlist_view')


def remove_from_wishlist(request, product_id):
    """Remove product from wishlist"""
    wishlist = request.session.get('wishlist', [])
    product = get_object_or_404(Product, id=product_id)
    
    if product_id in wishlist:
        wishlist.remove(product_id)
        request.session['wishlist'] = wishlist
        request.session.modified = True
        messages.success(request, f'{product.name} removed from wishlist!')
    
    return redirect('wishlist_view')


def wishlist_view(request):
    """Display customer's wishlist"""
    wishlist = request.session.get('wishlist', [])
    products = Product.objects.filter(id__in=wishlist)
    
    return render(request, 'store/wishlist.html', {
        'products': products,
        'wishlist_count': len(wishlist)
    })


def toggle_wishlist(request, product_id):
    """Toggle wishlist via AJAX"""
    wishlist = request.session.get('wishlist', [])
    product = get_object_or_404(Product, id=product_id)
    
    if product_id in wishlist:
        wishlist.remove(product_id)
        added = False
        message = f'{product.name} removed from wishlist!'
    else:
        wishlist.append(product_id)
        added = True
        message = f'{product.name} added to wishlist!'
    
    request.session['wishlist'] = wishlist
    request.session.modified = True
    
    return JsonResponse({
        'status': 'success',
        'added': added,
        'message': message,
        'wishlist_count': len(wishlist)
    })


def get_featured_products(request):
    """API endpoint to get featured products"""
    products = Product.objects.all()[:8]  # Get first 8 products
    products_data = []
    
    for product in products:
        products_data.append({
            'id': product.id,
            'name': product.name,
            'category': product.category,
            'price': product.price,
            'oldPrice': product.price + 50,  # Add some margin for discount display
            'emoji': '📦',
            'gradient': '135deg, #2e7d32, #4caf50',
            'rating': 4.5,
            'reviews': 42,
            'stock': product.stock or 100
        })
    
    return JsonResponse({'products': products_data})


def get_wishlist_count(request):
    """API endpoint to get wishlist count"""
    wishlist = request.session.get('wishlist', [])
    return JsonResponse({'count': len(wishlist)})
