# Product Detail Page Layout - Visual Summary

## Page Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│                    HOME / PRODUCTS / PRODUCT NAME                   │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────┬───────────────────────────────────┐
│   IMAGE GALLERY                  │   PRODUCT DETAILS                 │
│ ┌────────────────────────────┐   │ ┌─────────────────────────────┐   │
│ │                            │   │ │ Category Badge   ⭐⭐⭐⭐⭐    │   │
│ │    MAIN IMAGE              │   │ │ Rating & Reviews             │   │
│ │  (Click to zoom)           │   │ │                             │   │
│ │                            │   │ │ Product Name (Large Title)  │   │
│ │                            │   │ │ SKU: XXXX-XXXX-XXXX        │   │
│ ├────────────────────────────┤   │ │                             │   │
│ │ Thumb  Thumb  Thumb  Thumb │   │ │ ₹ 599    ₹ 689   Save 15%   │   │
│ │ 📷    📷     📷    📷      │   │ │ ✓ Free Shipping Pan India   │   │
│ └────────────────────────────┘   │ │                             │   │
│                                   │ │ ✓ In Stock (243 units)      │   │
│                                   │ │                             │   │
│                                   │ │ Quantity: [−] 1 [+]         │   │
│                                   │ │                             │   │
│                                   │ │ [🛒 Add to Cart] [❤️ Wishlist]│   │
│                                   │ │                             │   │
│                                   │ │ ✅ 100% Genuine            │   │
│                                   │ │ ✅ Best Price Guarantee     │   │
│                                   │ │ ✅ Free Delivery Pan India  │   │
│                                   │ │ ✅ 7-Day Easy Returns       │   │
│                                   │ │ ✅ Expert Farmer Support    │   │
│                                   │ └─────────────────────────────┘   │
└──────────────────────────────────┴───────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ DESCRIPTION & FEATURES SECTION                                      │
├──────────────────────────────────┬──────────────────────────────────┤
│ 📋 PRODUCT DESCRIPTION           │ ✨ KEY FEATURES                 │
│                                  │                                  │
│ High-quality hybrid tomato       │ ✓ Disease resistant             │
│ seeds are bred for disease       │ ✓ High yield                    │
│ resistance and high productivity.│ ✓ Large fruit size              │
│                                  │ ✓ 60-70 day maturity            │
│ DETAILED INFORMATION             │ ✓ Suitable for all climates     │
│                                  │ ✓ Excellent flavor              │
│ They mature in 60-70 days and   │                                  │
│ produce large, flavorful         │                                  │
│ tomatoes. Perfect for both       │                                  │
│ commercial and home gardens.     │                                  │
└──────────────────────────────────┴──────────────────────────────────┘

┌────────────────┬──────────────────┬────────────────────────────────┐
│ 🚚 SHIPPING    │ 🔄 RETURN &      │ 💬 CUSTOMER SUPPORT           │
│                │    EXCHANGE      │                                │
│ Free shipping  │ Easy 7-day       │ 24/7 support available.        │
│ on orders      │ returns. Full    │ Chat with experts for farming  │
│ above ₹500.    │ refund or        │ advice and product guidance.   │
│ Delivery in    │ exchange.        │                                │
│ 3-5 days.      │                  │                                │
└────────────────┴──────────────────┴────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🛍️ YOU MIGHT ALSO LIKE                                              │
├──────────────┬──────────────────┬────────────────────────────────┤
│ [Image]      │ [Image]          │ [Image]                        │
│ Category     │ Category         │ Category                       │
│ Product Name │ Product Name     │ Product Name                   │
│ Rating       │ Rating           │ Rating                         │
│ Description  │ Description      │ Description                    │
│ ₹450 Save12% │ ₹599 Save18%     │ ₹1299 Save20%                │
│ Stock: 156   │ Stock: 243       │ Stock: 87                     │
│ [Add to Cart]│ [Add to Cart]    │ [Add to Cart]                │
└──────────────┴──────────────────┴────────────────────────────────┘

ZOOM MODAL (Click on main image):
┌──────────────────────────────────────────────┐
│                   ✕                           │
│                                              │
│           [Zoomed Image]                     │
│           (Full size view)                   │
│                                              │
│           (Entire viewport background black) │
│           (Click or ✕ to close)             │
└──────────────────────────────────────────────┘
```

## Responsive Behavior

### Desktop (1200px+)
- 2-column layout: Image gallery left, details right
- 4 thumbnails visible in gallery
- Full-width features section below

### Tablet (768px - 1199px)
- Stacked layout (image above details)
- 2-column feature section
- Optimized spacing

### Mobile (< 768px)
- Single column
- Full-width image gallery
- Vertical scrolling
- Thumb images may reduce to 2-3 per row

## Interactive Elements

### Image Gallery
```
Main Image View:
- Background: Light gradient
- Image size: Max 400px height
- Border radius: 8px rounded corners
- Hover: Cursor becomes "zoom-in"
- Click: Opens full-size modal

Thumbnail Gallery:
- 4 items in grid
- Size: 80x80px thumbnails
- Border: 2px (green when selected, gray otherwise)
- Click: Changes main image
```

### Buttons
```
Add to Cart:
- Full width, green background
- Hover: Darker green + slight scale
- Click: Shows success notification + redirects

Wishlist:
- Fixed width, white with green border
- Hover: Light gray background
- Click: (Functionality ready to implement)
```

### Notifications
```
Success Message:
- Position: Top-right corner
- Background: Green (#4caf50)
- Message: Shows quantity and product name
- Duration: 3 seconds
- Animation: Slide in from right, slide out to right
```

## Color Scheme

```
Primary Green:     #2e7d32 (Dark green - buttons, badges)
Accent Green:      #4caf50 (Bright green - success)
Orange:            #ff9800 (Highlights, discounts)
Red:               #ff5722 (Save badges)
Dark:              #212121 (Text headings)
Gray:              #666666 (Body text)
Light Gray:        #f5f5f5 (Background sections)
Border Gray:       #dddddd (Dividers)
White:             #ffffff (Card backgrounds)
```

## Font & Typography

```
Headers:
- Product Name: 32px bold
- Section Titles: 22px bold
- Subsections: 18px bold

Body Text:
- Regular: 14-16px
- Description: 15px with 1.8 line height
- Price: 36px bold

Categories/Labels:
- 12px bold with rounded background
```

## Spacing

```
Main Container:
- Max width: 1200px
- Padding: 20px sides
- Margin: Auto center

Card Padding:
- 30px standard
- 25px smaller cards
- 20px sections

Grid Gaps:
- Large sections: 40px gap
- Cards: 20px gap
- Thumbnails: 10px gap
```

---

This professional layout matches modern e-commerce sites like Amazon, Flipkart, and specialized agricultural marketplaces!
