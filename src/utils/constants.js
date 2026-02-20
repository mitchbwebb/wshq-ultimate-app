// WSHQ Brand Colors
export const COLORS = {
  GOLD: '#C8A951',
  NAVY: '#1A1A2E',
  WHITE: '#FFFFFF',
  LIGHT: '#F5F5F5',
  DARK: '#0F0F1E',
}

// WSHQ Brand Info
export const BRAND = {
  NAME: 'WSHQ Ultimate App',
  FULL_NAME: 'Webb Services HQ',
  CONTACT_EMAIL: 'mitchbwebb@gmail.com',
  EBAY_STORE: 'ebay.com/str/webbserviceshq',
  EBAY_STORE_URL: 'https://ebay.com/str/webbserviceshq',
}

// eBay Fee Structure
export const FEE_RATES = {
  FINAL_VALUE_FEE: 0.129, // 12.9%
  FINAL_VALUE_FEE_FIXED: 0.30, // $0.30 per item
  PROMOTED_LISTINGS_MIN: 0.08, // 8%
  PROMOTED_LISTINGS_MAX: 0.13, // 13%
  PROMOTED_LISTINGS_DEFAULT: 0.10, // 10% (average)
  TOTAL_AVERAGE: 0.28, // ~28% total (FVF + Promoted)
}

// Shipping Defaults
export const SHIPPING_DEFAULTS = {
  HANDLING_TIME_DAYS: 1,
  DEFAULT_ZIP: '84005',
  PRIMARY_CARRIER: 'USPS',
  PRIMARY_SERVICE: 'Ground Advantage',
}

// Condition Options
export const CONDITIONS = [
  { value: 'new', label: 'New', description: 'New, unused, unopened' },
  { value: 'like-new', label: 'Like New', description: 'Like new condition' },
  { value: 'excellent', label: 'Excellent', description: 'Excellent condition' },
  { value: 'good', label: 'Good', description: 'Good condition' },
  { value: 'acceptable', label: 'Acceptable', description: 'Acceptable condition' },
  { value: 'for-parts', label: 'For Parts or Not Working', description: 'For parts or not working' },
]

// Item Categories (Common eBay categories)
export const CATEGORIES = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'home-garden', label: 'Home & Garden' },
  { value: 'clothing-shoes', label: 'Clothing, Shoes & Accessories' },
  { value: 'collectibles', label: 'Collectibles' },
  { value: 'sports', label: 'Sports & Outdoors' },
  { value: 'toys', label: 'Toys & Hobbies' },
  { value: 'business-industrial', label: 'Business & Industrial' },
  { value: 'motors', label: 'Motors' },
  { value: 'music', label: 'Musical Instruments' },
  { value: 'books', label: 'Books & Magazines' },
  { value: 'art', label: 'Art' },
  { value: 'jewelry', label: 'Jewelry & Watches' },
  { value: 'health', label: 'Health & Beauty' },
  { value: 'other', label: 'Other' },
]

// Brand Options (Common brands - expandable)
export const BRANDS = [
  'Apple',
  'Samsung',
  'Sony',
  'LG',
  'Dell',
  'HP',
  'Lenovo',
  'Microsoft',
  'Nintendo',
  'Canon',
  'Nikon',
  'GoPro',
  'DJI',
  'Beats',
  'Bose',
  'JBL',
  'Philips',
  'Panasonic',
  'Olympus',
  'Fujifilm',
  'Pentax',
  'Yashica',
  'Kodak',
  'Minolta',
  'Mamiya',
  'Hasselblad',
  'Leica',
  'Contax',
  'Kiev',
  'Fed',
  'Other',
  'Unbranded',
]

// eBay Shipping Services
export const SHIPPING_SERVICES = [
  {
    carrier: 'USPS',
    services: [
      { id: 'ga', name: 'Ground Advantage', deliveryDays: '1-8' },
      { id: 'priority', name: 'Priority Mail', deliveryDays: '1-3' },
      { id: 'express', name: 'Express Mail', deliveryDays: '1-2' },
      { id: 'flat-rate', name: 'Flat Rate', deliveryDays: '1-3' },
    ],
  },
  {
    carrier: 'UPS',
    services: [
      { id: 'ground', name: 'Ground', deliveryDays: '1-5' },
      { id: '3-day', name: '3 Day Select', deliveryDays: '3' },
      { id: 'second', name: '2nd Day Air', deliveryDays: '2' },
      { id: 'next', name: 'Next Day Air', deliveryDays: '1' },
    ],
  },
  {
    carrier: 'FedEx',
    services: [
      { id: 'ground', name: 'Ground', deliveryDays: '1-5' },
      { id: 'home', name: 'Home Delivery', deliveryDays: '1-5' },
      { id: '2day', name: '2 Day', deliveryDays: '2' },
      { id: 'express', name: 'Overnight', deliveryDays: '1' },
    ],
  },
]

// Box Sizes (Estimated)
export const BOX_SIZES = [
  { size: 'Small', dimensions: '8x6x4', weight: 1, priceEst: 2.50 },
  { size: 'Medium', dimensions: '12x9x6', weight: 2, priceEst: 4.00 },
  { size: 'Large', dimensions: '18x14x8', weight: 5, priceEst: 6.50 },
  { size: 'Extra Large', dimensions: '24x18x10', weight: 10, priceEst: 9.00 },
]

// ROI Thresholds for Buy Advisor
export const ROI_THRESHOLDS = {
  EXCELLENT: 0.5, // 50%+ ROI
  GOOD: 0.3, // 30-50% ROI
  FAIR: 0.1, // 10-30% ROI
  POOR: 0, // Below 10% ROI
}

// Sell-through Rate Benchmarks
export const SELLTHROUGH_BENCHMARKS = {
  EXCELLENT: 7, // Sells in under 7 days
  GOOD: 14, // Sells in 7-14 days
  FAIR: 30, // Sells in 14-30 days
  SLOW: 60, // Sells in 30-60 days
  VERY_SLOW: 90, // Sells in 60+ days
}

// Navigation Items
export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { id: 'listing-creator', label: 'Listing Creator', path: '/listing-creator', icon: 'FileText' },
  { id: 'pricing-tool', label: 'Pricing Tool', path: '/pricing-tool', icon: 'DollarSign' },
  { id: 'buy-advisor', label: 'Buy Advisor', path: '/buy-advisor', icon: 'TrendingUp' },
  { id: 'shipping-calc', label: 'Shipping Calc', path: '/shipping-calc', icon: 'Box' },
  { id: 'photo-editor', label: 'Photo Editor', path: '/photo-editor', icon: 'Image' },
]

// Feature Status
export const FEATURE_STATUS = {
  ACTIVE: 'active',
  COMING_SOON: 'coming-soon',
  BETA: 'beta',
}

// Defaults for Calculations
export const CALCULATION_DEFAULTS = {
  MIN_PROFIT: 5,
  MIN_PROFIT_PERCENTAGE: 0.1,
  MIN_ROI_THRESHOLD: 0.1,
  DEFAULT_HOLDING_COST_PER_DAY: 0.1,
}

// Photo Upload Constraints
export const PHOTO_CONSTRAINTS = {
  MAX_PHOTOS: 12,
  MIN_PHOTOS: 1,
  ACCEPTED_FORMATS: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_FILE_SIZE: 10485760, // 10MB
}

// Local Storage Keys
export const STORAGE_KEYS = {
  RECENT_LISTINGS: 'wshq_recent_listings',
  FAVORITES: 'wshq_favorites',
  USER_PREFERENCES: 'wshq_user_preferences',
  SEARCH_HISTORY: 'wshq_search_history',
}

export default {
  COLORS,
  BRAND,
  FEE_RATES,
  SHIPPING_DEFAULTS,
  CONDITIONS,
  CATEGORIES,
  BRANDS,
  SHIPPING_SERVICES,
  BOX_SIZES,
  ROI_THRESHOLDS,
  SELLTHROUGH_BENCHMARKS,
  NAV_ITEMS,
  FEATURE_STATUS,
  CALCULATION_DEFAULTS,
  PHOTO_CONSTRAINTS,
  STORAGE_KEYS,
}
