export type PageRoute =
  | 'home'
  | 'collections'
  | 'offers'
  | 'about'
  | 'contact'
  | 'checkout'
  | 'wishlist';

export type CategoryId =
  | 'all'
  | 'gold-jewellery'
  | 'silver-jewellery'
  | 'diamond-jewellery'
  | 'bridal-jewellery'
  | 'necklace-sets'
  | 'earrings'
  | 'bangles'
  | 'rings'
  | 'chains'
  | 'traditional-jewellery';

export interface CategoryInfo {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
  objectPosition?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  originalPrice?: number;
  weight?: string;
  purity: string;
  availability: 'In Stock' | 'Made to Order' | 'Limited Stock';
  description: string;
  craftNote: string;
  image: string;
  objectPosition?: string;
  imageScale?: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isOffer?: boolean;
  offerLabel?: string;
  sku: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CheckoutForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  paymentPreference: 'WhatsApp Confirmation' | 'Cash on Delivery (Enquiry)' | 'Showroom Pickup (Hyderabad)';
  notes: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customer: CheckoutForm;
  items: Array<{
    name: string;
    sku: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    weight?: string;
  }>;
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

export interface PriceOverride {
  price?: number;
  originalPrice?: number;
  availability?: Product['availability'];
}
