// ============================================
// APNA KISHAN MALL - DYNAMIC HOME PAGE WITH IMAGE UPLOADS
// ============================================

// ========== CAROUSEL DATA (WITH IMAGE SUPPORT) ==========
const carouselItems = [
    { 
        emoji: "🌱", 
        title: "Premium Seeds", 
        description: "High-quality hybrid seeds for maximum yield",
        image: null  // Can be set to image URL
    },
    { 
        emoji: "🧪", 
        title: "Organic Fertilizers", 
        description: "Chemical-free fertilizers for healthy crops",
        image: null
    },
    { 
        emoji: "💧", 
        title: "Irrigation Systems", 
        description: "Modern drip and sprinkler irrigation solutions",
        image: null
    },
    { 
        emoji: "🔧", 
        title: "Farm Equipment", 
        description: "Quality tools and machinery for farming",
        image: null
    }
];

let currentCarouselIndex = 0;

// ========== DATA CONFIGURATION ==========
const homePageData = {
    features: [
        { icon: "🚚", title: "Fast Delivery", description: "Quick and safe delivery across India" },
        { icon: "✅", title: "100% Genuine", description: "All products certified and original" },
        { icon: "💰", title: "Best Prices", description: "Affordable rates for all farmers" },
        { icon: "🤝", title: "Expert Support", description: "24/7 farmer assistance & guidance" },
        { icon: "📱", title: "Easy to Use", description: "Simple checkout in just 2 steps" },
        { icon: "🌍", title: "Pan India Service", description: "Available in all states & regions" }
    ],

    categories: [
        { name: "🌱 Seeds", emoji: "🌱", id: "seeds" },
        { name: "🧪 Fertilizers", emoji: "🧪", id: "fertilizers" },
        { name: "🛡️ Crop Protection", emoji: "🛡️", id: "crop-protection" },
        { name: "⚙️ Equipment", emoji: "⚙️", id: "equipment" },
        { name: "💧 Irrigation", emoji: "💧", id: "irrigation" },
        { name: "🐄 Animal Care", emoji: "🐄", id: "animal-care" }
    ],

    featuredProducts: [
        { 
            id: 1, 
            name: "Premium Hybrid Wheat Seeds", 
            category: "Seeds", 
            price: 450, 
            oldPrice: 550,
            emoji: "🌱",
            gradient: "135deg, #2e7d32, #4caf50",
            rating: 5,
            reviews: 342,
            stock: 450
        },
        { 
            id: 2, 
            name: "Organic NPK Fertilizer Mix", 
            category: "Fertilizers", 
            price: 599, 
            oldPrice: 750,
            emoji: "🧪",
            gradient: "135deg, #ff9800, #ffb74d",
            rating: 5,
            reviews: 289,
            stock: 680
        },
        { 
            id: 3, 
            name: "Drip Irrigation Complete Kit", 
            category: "Irrigation", 
            price: 1299, 
            oldPrice: 1599,
            emoji: "💧",
            gradient: "135deg, #2196f3, #64b5f6",
            rating: 4.5,
            reviews: 156,
            stock: 120
        },
        { 
            id: 4, 
            name: "Crop Protection Spray", 
            category: "Crop Protection", 
            price: 350, 
            oldPrice: 450,
            emoji: "🛡️",
            gradient: "135deg, #ff5722, #ff7043",
            rating: 4.8,
            reviews: 215,
            stock: 390
        }
    ],

    testimonials: [
        {
            name: "Ramesh Kumar",
            location: "Maharashtra",
            text: "Excellent products and service! Delivery was on time and the quality exceeded my expectations.",
            rating: 5,
            image: "👨‍🌾"
        },
        {
            name: "Priya Sharma",
            location: "Punjab",
            text: "Best prices I found for fertilizers. The customer support team helped me choose the right product.",
            rating: 5,
            image: "👩‍🌾"
        },
        {
            name: "Rajesh Patel",
            location: "Gujarat",
            text: "Very convenient platform. Got everything I needed for my farm at affordable prices.",
            rating: 4.5,
            image: "👨‍🌾"
        },
        {
            name: "Meera Singh",
            location: "Uttar Pradesh",
            text: "Authentic products and fast delivery. Highly recommend to all farmers!",
            rating: 5,
            image: "👩‍🌾"
        }
    ],

    deals: [
        { icon: "🌱", title: "Seeds Collection", discount: "25% OFF", originalPrice: "₹500-₹1000", salePrice: "₹375-₹750", badge: "HOT" },
        { icon: "🧪", title: "Fertilizers Sale", discount: "30% OFF", originalPrice: "₹400-₹800", salePrice: "₹280-₹560", badge: "BEST" },
        { icon: "💧", title: "Irrigation Systems", discount: "20% OFF", originalPrice: "₹2000-₹5000", salePrice: "₹1600-₹4000", badge: "SALE" },
        { icon: "🔧", title: "Farm Tools", discount: "15% OFF", originalPrice: "₹1000-₹3000", salePrice: "₹850-₹2550", badge: "NEW" }
    ],

    faqs: [
        {
            question: "How fast is the delivery?",
            answer: "We deliver across India in 3-5 business days. Free shipping on orders above ₹500. Express delivery available for select areas."
        },
        {
            question: "Are products genuine?",
            answer: "100% genuine products. All items are sourced directly from certified manufacturers and quality tested before delivery."
        },
        {
            question: "What's your return policy?",
            answer: "Easy 7-day returns! If you're not satisfied, return the product for a full refund or exchange at no extra cost."
        },
        {
            question: "Do you provide farming advice?",
            answer: "Yes! Our expert team is available 24/7 to provide guidance on product selection and farming best practices."
        },
        {
            question: "How can I track my order?",
            answer: "You'll receive a tracking link via email/SMS. You can also check status in your account dashboard anytime."
        },
        {
            question: "What payment methods are available?",
            answer: "We accept all major payment methods including UPI, credit/debit cards, net banking, and Cash on Delivery."
        }
    ]
};

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeHomePage();
    initializeCarousel();
    initializeCarouselUploadPanel();
    updateCartCount();
    setupTopSearch();
    setupAdvancedSearch();
});

// ========== CAROUSEL FUNCTIONS WITH IMAGE SUPPORT ==========
function initializeCarousel() {
    renderCarousel();
    // Auto-rotate carousel every 5 seconds
    setInterval(() => {
        nextCarousel();
    }, 5000);
}

function renderCarousel() {
    const carouselContent = document.getElementById('carouselContent');
    if (!carouselContent) return;

    const item = carouselItems[currentCarouselIndex];
    
    // Use image if available, otherwise use emoji
    let content = '';
    if (item.image) {
        content = `<img src="${item.image}" alt="${item.title}" style="max-width: 100%; max-height: 200px; object-fit: contain; border-radius: 8px;">`;
    } else {
        content = `<div style="font-size: 100px; margin-bottom: 20px;">${item.emoji}</div>`;
    }

    carouselContent.innerHTML = `
        <div style="text-align: center; color: white; animation: fadeIn 0.5s ease;">
            ${content}
            <h2 style="margin: 20px 0 10px 0; font-size: 32px;">${item.title}</h2>
            <p style="margin: 0; font-size: 18px; opacity: 0.9;">${item.description}</p>
        </div>
    `;

    // Update indicators
    const indicators = document.getElementById('carouselIndicators');
    if (indicators) {
        indicators.innerHTML = carouselItems.map((_, index) => `
            <button onclick="goToCarouselSlide(${index})" 
                    style="width: 12px; height: 12px; border-radius: 50%; border: none; cursor: pointer; background: ${index === currentCarouselIndex ? 'white' : 'rgba(255,255,255,0.5)'}; transition: all 0.3s ease;"
                    onmouseover="this.style.background='white'"
                    onmouseout="this.style.background='${index === currentCarouselIndex ? 'white' : 'rgba(255,255,255,0.5)'}'">
            </button>
        `).join('');
    }
}

function nextCarousel() {
    currentCarouselIndex = (currentCarouselIndex + 1) % carouselItems.length;
    renderCarousel();
}

function prevCarousel() {
    currentCarouselIndex = (currentCarouselIndex - 1 + carouselItems.length) % carouselItems.length;
    renderCarousel();
}

function goToCarouselSlide(index) {
    currentCarouselIndex = index;
    renderCarousel();
}

// ========== UPLOAD CAROUSEL IMAGE FUNCTION ==========
function uploadCarouselImage(slideIndex, imageUrl) {
    if (slideIndex >= 0 && slideIndex < carouselItems.length) {
        carouselItems[slideIndex].image = imageUrl;
        if (slideIndex === currentCarouselIndex) {
            renderCarousel();
        }
        showNotification('✓ Carousel image updated successfully!', 'success');
    }
}

// ========== CAROUSEL IMAGE UPLOAD PANEL INITIALIZATION ==========
function initializeCarouselUploadPanel() {
    const uploadControls = document.getElementById('uploadControls');
    if (!uploadControls) return;
    
    uploadControls.innerHTML = carouselItems.map((item, index) => `
        <div style="background: white; padding: 15px; border-radius: 6px; border: 1px solid #c8e6c9;">
            <label style="display: block; margin-bottom: 10px; color: #2e7d32; font-weight: bold;">
                Slide ${index + 1}: ${item.title}
            </label>
            <input type="file" id="carouselImage${index}" accept="image/*" 
                   style="padding: 8px; border: 1px solid #ddd; border-radius: 4px; width: 100%; margin-bottom: 10px; display: none;">
            <button type="button" onclick="document.getElementById('carouselImage${index}').click()" 
                    style="width: 100%; padding: 8px; background: #2e7d32; color: white; border: none; border-radius: 4px; cursor: pointer; margin-bottom: 10px;">
                📸 Choose Image
            </button>
            <div id="imagePreview${index}" style="margin: 10px 0; text-align: center; display: none;">
                <img id="img${index}" style="max-width: 100%; max-height: 150px; border-radius: 4px;">
            </div>
            <div id="imageStatus${index}" style="font-size: 12px; color: #666; margin-bottom: 10px; text-align: center;">
                ${item.image ? '✓ Image set' : 'No image'}
            </div>
            <button type="button" onclick="uploadCarouselImageFromFile(${index})" 
                    style="width: 100%; padding: 8px; background: #4caf50; color: white; border: none; border-radius: 4px; cursor: pointer; margin-bottom: 8px;">
                ✓ Upload & Set
            </button>
            <button type="button" onclick="clearCarouselImage(${index})" 
                    style="width: 100%; padding: 8px; background: #f44336; color: white; border: none; border-radius: 4px; cursor: pointer;">
                ✕ Clear Image
            </button>
        </div>
    `).join('');
    
    // Add file input change listeners
    carouselItems.forEach((_, index) => {
        const fileInput = document.getElementById(`carouselImage${index}`);
        if (fileInput) {
            fileInput.addEventListener('change', function(e) {
                if (e.target.files && e.target.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        const preview = document.getElementById(`imagePreview${index}`);
                        const img = document.getElementById(`img${index}`);
                        if (preview && img) {
                            img.src = event.target.result;
                            preview.style.display = 'block';
                        }
                    };
                    reader.readAsDataURL(e.target.files[0]);
                }
            });
        }
    });
}

// Upload carousel image from file input
function uploadCarouselImageFromFile(slideIndex) {
    const fileInput = document.getElementById(`carouselImage${slideIndex}`);
    if (!fileInput || !fileInput.files || !fileInput.files[0]) {
        showNotification('Please select an image first', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        const imageUrl = event.target.result;
        uploadCarouselImage(slideIndex, imageUrl);
        document.getElementById(`imageStatus${slideIndex}`).textContent = '✓ Image set';
        showNotification(`Slide ${slideIndex + 1} image updated!`, 'success');
    };
    reader.readAsDataURL(fileInput.files[0]);
}

// Clear carousel image
function clearCarouselImage(slideIndex) {
    if (slideIndex >= 0 && slideIndex < carouselItems.length) {
        carouselItems[slideIndex].image = null;
        document.getElementById(`carouselImage${slideIndex}`).value = '';
        document.getElementById(`imagePreview${slideIndex}`).style.display = 'none';
        document.getElementById(`imageStatus${slideIndex}`).textContent = 'No image';
        renderCarousel();
        showNotification(`Slide ${slideIndex + 1} image cleared!`, 'success');
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeHomePage();
    initializeCarousel();
    initializeCarouselUploadPanel();
    updateCartCount();
    setupTopSearch();
    setupAdvancedSearch();
});

// ========== CAROUSEL FUNCTIONS ==========
function initializeCarousel() {
    renderCarousel();
    // Auto-rotate carousel every 5 seconds
    setInterval(() => {
        nextCarousel();
    }, 5000);
}

function renderCarousel() {
    const carouselContent = document.getElementById('carouselContent');
    if (!carouselContent) return;

    const item = carouselItems[currentCarouselIndex];
    carouselContent.innerHTML = `
        <div style="text-align: center; color: white; animation: fadeIn 0.5s ease;">
            <div style="font-size: 100px; margin-bottom: 20px;">${item.emoji}</div>
            <h2 style="margin: 0 0 10px 0; font-size: 32px;">${item.title}</h2>
            <p style="margin: 0; font-size: 18px; opacity: 0.9;">${item.description}</p>
        </div>
    `;

    // Update indicators
    const indicators = document.getElementById('carouselIndicators');
    if (indicators) {
        indicators.innerHTML = carouselItems.map((_, index) => `
            <button onclick="goToCarouselSlide(${index})" 
                    style="width: 12px; height: 12px; border-radius: 50%; border: none; cursor: pointer; background: ${index === currentCarouselIndex ? 'white' : 'rgba(255,255,255,0.5)'}; transition: all 0.3s ease;"
                    onmouseover="this.style.background='white'"
                    onmouseout="this.style.background='${index === currentCarouselIndex ? 'white' : 'rgba(255,255,255,0.5)'}'">
            </button>
        `).join('');
    }
}

function nextCarousel() {
    currentCarouselIndex = (currentCarouselIndex + 1) % carouselItems.length;
    renderCarousel();
}

function prevCarousel() {
    currentCarouselIndex = (currentCarouselIndex - 1 + carouselItems.length) % carouselItems.length;
    renderCarousel();
}

function goToCarouselSlide(index) {
    currentCarouselIndex = index;
    renderCarousel();
}

function initializeHomePage() {
    renderFeatures();
    renderCategories();
    renderFeaturedProducts();
    renderTestimonials();
    renderDeals();
    renderFAQs();
}

// ========== FEATURES SECTION ==========
function renderFeatures() {
    const container = document.getElementById('featuresSection');
    if (!container) return;

    container.innerHTML = homePageData.features.map(feature => `
        <div class="card" style="cursor: pointer; transition: all 0.3s ease;" 
             onmouseover="this.style.transform='translateY(-8px)'" 
             onmouseout="this.style.transform='translateY(0)'">
            <div style="font-size: 40px; margin-bottom: 10px;">${feature.icon}</div>
            <strong style="font-size: 16px;">${feature.title}</strong>
            <p style="font-size: 14px; color: #666; margin-top: 8px; margin-bottom: 0;">${feature.description}</p>
        </div>
    `).join('');
}

// ========== CATEGORIES SECTION ==========
function renderCategories() {
    const list = document.getElementById('category-list');
    if (!list) return;

    list.innerHTML = homePageData.categories.map((cat, index) => `
        <div class="card" style="cursor: pointer; transition: all 0.3s ease; text-align: center;" 
             onmouseover="this.style.transform='scale(1.08)'; this.style.backgroundColor='#ffeb3b'; this.style.color='#2e7d32'" 
             onmouseout="this.style.transform='scale(1)'; this.style.backgroundColor='white'; this.style.color='#212121'"
             onclick="window.location.href='/products/'">
            <div style="font-size: 48px; margin-bottom: 15px;">${cat.emoji}</div>
            <strong style="font-size: 16px;">${cat.name}</strong>
        </div>
    `).join('');
}

// ========== FEATURED PRODUCTS SECTION ==========
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    // Fetch real products from API
    fetch('/api/featured-products/')
        .then(response => response.json())
        .then(data => {
            const products = data.products || [];
            container.innerHTML = products.map(product => {
                const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
                return `
                    <div class="product-card">
                        <div class="product-card-image" style="background: linear-gradient(${product.gradient});">
                            <div style="font-size: 60px;">${product.emoji}</div>
                        </div>
                        <div class="product-card-body">
                            <div class="category">${product.category}</div>
                            <h3>${product.name}</h3>
                            <div class="rating">⭐⭐⭐⭐⭐ (${product.reviews} reviews)</div>
                            <p style="font-size: 13px; color: #666; margin-bottom: 10px;">High quality, trusted by farmers</p>
                            <div>
                                <span class="price">₹${product.price}</span>
                                <span class="old-price">₹${product.oldPrice}</span>
                                <span class="discount">Save ${discount}%</span>
                            </div>
                            <div style="margin: 10px 0; font-size: 12px; color: #ff9800;">
                                ✓ Stock: ${product.stock} units
                            </div>
                            <a href="/add-to-cart/${product.id}/" class="btn-primary" onclick="addToCart(${product.id}, '${product.name}'); return false;">
                                🛒 Add to Cart
                            </a>
                        </div>
                    </div>
                `;
            }).join('');
        })
        .catch(error => {
            console.error('Error fetching featured products:', error);
            // Fallback to hardcoded products if API fails
            container.innerHTML = homePageData.featuredProducts.map(product => {
                const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
                return `
                    <div class="product-card">
                        <div class="product-card-image" style="background: linear-gradient(${product.gradient});">
                            <div style="font-size: 60px;">${product.emoji}</div>
                        </div>
                        <div class="product-card-body">
                            <div class="category">${product.category}</div>
                            <h3>${product.name}</h3>
                            <div class="rating">⭐⭐⭐⭐⭐ (${product.reviews} reviews)</div>
                            <p style="font-size: 13px; color: #666; margin-bottom: 10px;">High quality, trusted by farmers</p>
                            <div>
                                <span class="price">₹${product.price}</span>
                                <span class="old-price">₹${product.oldPrice}</span>
                                <span class="discount">Save ${discount}%</span>
                            </div>
                            <div style="margin: 10px 0; font-size: 12px; color: #ff9800;">
                                ✓ Stock: ${product.stock} units
                            </div>
                            <a href="/add-to-cart/${product.id}/" class="btn-primary" onclick="addToCart(${product.id}, '${product.name}'); return false;">
                                🛒 Add to Cart
                            </a>
                        </div>
                    </div>
                `;
            }).join('');
        });
}

// ========== TESTIMONIALS SECTION ==========
function renderTestimonials() {
    const container = document.getElementById('testimonialsSection');
    if (!container) return;

    container.innerHTML = homePageData.testimonials.map(testimonial => `
        <div style="background: white; padding: 25px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); transition: all 0.3s ease;"
             onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 4px 16px rgba(0,0,0,0.15)'"
             onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)'">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                <div style="font-size: 40px;">${testimonial.image}</div>
                <div>
                    <h4 style="margin: 0; color: #212121; font-size: 16px;">${testimonial.name}</h4>
                    <p style="margin: 5px 0 0 0; color: #999; font-size: 13px;">📍 ${testimonial.location}</p>
                </div>
            </div>
            <div style="color: #ff9800; margin-bottom: 10px;">
                ${'⭐'.repeat(Math.floor(testimonial.rating))}${testimonial.rating % 1 ? '⭐' : ''}
            </div>
            <p style="color: #666; line-height: 1.6; margin: 0; font-style: italic;">"${testimonial.text}"</p>
        </div>
    `).join('');
}

// ========== HOT DEALS SECTION ==========
function renderDeals() {
    const container = document.getElementById('dealsSection');
    if (!container) return;

    container.innerHTML = homePageData.deals.map(deal => `
        <div style="background: linear-gradient(135deg, #fff9e6 0%, #fff3cd 100%); padding: 25px; border-radius: 8px; border-left: 5px solid #ff9800; transition: all 0.3s ease; cursor: pointer;"
             onmouseover="this.style.transform='translateX(10px)'; this.style.boxShadow='0 8px 20px rgba(255,152,0,0.2)'"
             onmouseout="this.style.transform='translateX(0)'; this.style.boxShadow='none'">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                <div style="font-size: 40px;">${deal.icon}</div>
                <span style="background: #ff5722; color: white; padding: 5px 12px; border-radius: 20px; font-size: 11px; font-weight: bold;">${deal.badge}</span>
            </div>
            <h3 style="margin: 10px 0; color: #212121; font-size: 18px;">${deal.title}</h3>
            <div style="margin-bottom: 15px;">
                <span style="font-size: 24px; font-weight: bold; color: #ff5722;">${deal.discount}</span>
            </div>
            <p style="margin: 8px 0; color: #666; font-size: 13px;">
                <span style="text-decoration: line-through;">Was ${deal.originalPrice}</span>
            </p>
            <p style="margin: 8px 0 15px 0; color: #4caf50; font-weight: bold; font-size: 16px;">
                Now ${deal.salePrice}
            </p>
            <a href="/products/" style="display: inline-block; padding: 10px 20px; background: #ff9800; color: white; text-decoration: none; border-radius: 4px; font-weight: bold; transition: all 0.3s ease;"
               onmouseover="this.style.background='#ff6f00'"
               onmouseout="this.style.background='#ff9800'">
                Shop Now →
            </a>
        </div>
    `).join('');
}

// ========== FAQ SECTION ==========
function renderFAQs() {
    const container = document.getElementById('faqSection');
    if (!container) return;

    container.innerHTML = homePageData.faqs.map((faq, index) => `
        <div style="background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
            <button onclick="toggleFAQ(${index})" style="width: 100%; padding: 20px; background: #f5f5f5; border: none; text-align: left; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: all 0.3s ease;"
                    onmouseover="this.style.backgroundColor='#e8f5e9'"
                    onmouseout="this.style.backgroundColor='#f5f5f5'">
                <h4 style="margin: 0; color: #212121; font-size: 16px;">${faq.question}</h4>
                <span id="faq-icon-${index}" style="color: #2e7d32; font-size: 20px;">+</span>
            </button>
            <div id="faq-answer-${index}" style="max-height: 0; overflow: hidden; transition: max-height 0.3s ease;">
                <p style="padding: 20px; color: #666; margin: 0; background: white; line-height: 1.8;">
                    ${faq.answer}
                </p>
            </div>
        </div>
    `).join('');
}

// ========== UTILITY FUNCTIONS ==========
function toggleFAQ(index) {
    const answer = document.getElementById(`faq-answer-${index}`);
    const icon = document.getElementById(`faq-icon-${index}`);
    
    if (answer.style.maxHeight === '0px' || answer.style.maxHeight === '') {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        icon.textContent = '−';
    } else {
        answer.style.maxHeight = '0px';
        icon.textContent = '+';
    }
}

function closeBanner() {
    const banner = document.getElementById('promotionalBanner');
    if (banner) {
        banner.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => banner.remove(), 300);
    }
}

function setupTopSearch() {
    const topSearch = document.getElementById('topSearch');
    if (topSearch) {
        topSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performTopSearch();
            }
        });
        // Add real-time suggestions
        topSearch.addEventListener('input', (e) => {
            showSearchSuggestions(e.target.value);
        });
    }
}

function performTopSearch() {
    const query = document.getElementById('topSearch').value;
    if (query.trim()) {
        window.location.href = `/products/?search=${encodeURIComponent(query)}`;
    }
}

function performPageSearch() {
    const query = document.getElementById('pageSearch').value;
    if (query.trim()) {
        window.location.href = `/products/?search=${encodeURIComponent(query)}`;
    }
}

function performSearch() {
    const query = document.getElementById('globalSearch').value;
    if (query.trim()) {
        window.location.href = `/products/?search=${encodeURIComponent(query)}`;
    }
}

// ========== ADVANCED SEARCH FUNCTIONALITY ==========
function setupAdvancedSearch() {
    const searchInput = document.getElementById('topSearch');
    if (searchInput) {
        // Add autocomplete suggestions
        const suggestions = [
            'Seeds',
            'Fertilizers',
            'Irrigation',
            'Equipment',
            'Crop Protection',
            'Animal Care',
            'Organic Products',
            'Tools',
            'Pesticides'
        ];

        window.searchSuggestions = suggestions;
    }
}

function showSearchSuggestions(query) {
    const topSearch = document.getElementById('topSearch');
    if (!topSearch) return;

    // Remove existing suggestions
    const existingSuggestions = document.getElementById('searchSuggestionsDropdown');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }

    if (!query.trim()) return;

    const suggestions = [
        'Seeds',
        'Fertilizers',
        'Irrigation',
        'Equipment',
        'Crop Protection',
        'Animal Care',
        'Organic Products',
        'Tools',
        'Pesticides'
    ];

    const filtered = suggestions.filter(s => 
        s.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length > 0) {
        const suggestionBox = document.createElement('div');
        suggestionBox.id = 'searchSuggestionsDropdown';
        suggestionBox.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #ddd;
            border-top: none;
            border-radius: 0 0 4px 4px;
            max-height: 200px;
            overflow-y: auto;
            z-index: 1000;
            margin-top: -2px;
        `;

        suggestionBox.innerHTML = filtered.map(suggestion => `
            <div onclick="selectSuggestion('${suggestion}')" 
                 style="padding: 12px 18px; cursor: pointer; border-bottom: 1px solid #f0f0f0; transition: all 0.2s ease;"
                 onmouseover="this.style.backgroundColor='#f5f5f5'"
                 onmouseout="this.style.backgroundColor='white'">
                🔍 ${suggestion}
            </div>
        `).join('');

        topSearch.parentElement.style.position = 'relative';
        topSearch.parentElement.appendChild(suggestionBox);
    }
}

function selectSuggestion(suggestion) {
    const topSearch = document.getElementById('topSearch');
    topSearch.value = suggestion;
    const dropdown = document.getElementById('searchSuggestionsDropdown');
    if (dropdown) dropdown.remove();
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    if (!email || !email.includes('@')) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Save to localStorage for demo
    let subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
    subscribers.push(email);
    localStorage.setItem('subscribers', JSON.stringify(subscribers));
    
    showNotification('✓ Successfully subscribed! Check your email for special offers.', 'success');
    document.getElementById('newsletterEmail').value = '';
}

function addToCart(productId, productName) {
    let cart = JSON.parse(localStorage.getItem('cart') || '{}');
    cart[productId] = (cart[productId] || 0) + 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartCount();
    showNotification(`✓ ${productName} added to cart!`, 'success');
    
    setTimeout(() => {
        window.location.href = `/add-to-cart/${productId}/`;
    }, 1500);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '{}');
    const count = Object.values(cart).reduce((a, b) => a + b, 0);
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = count;
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 16px 24px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
    
    @keyframes slideUp {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(-100px); opacity: 0; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

console.log('✓ Apna Kishan Mall - Dynamic Home Page with Carousel Image Upload Ready!');
