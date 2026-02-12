export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: string;
  categories: string[];
  address: string;
  isSponsored?: boolean;
  promoText?: string;
  freeDeliveryOver?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  customizations?: CustomizationGroup[];
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required: boolean;
  minSelect: number;
  maxSelect: number;
  type: 'radio' | 'checkbox';
  options: CustomizationOption[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  selected?: boolean;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  customizations: { groupName: string; selected: string[]; extraPrice: number }[];
  totalPrice: number;
  restaurantId: string;
  restaurantName: string;
}

export interface Order {
  id: string;
  restaurantName: string;
  restaurantAddress: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  taxes: number;
  tip: number;
  discount: number;
  total: number;
  status: 'placed' | 'preparing' | 'on_the_way' | 'delivered';
  estimatedTime: string;
  placedAt: string;
  deliveryAddress: string;
  courierName?: string;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  aptUnit?: string;
  deliveryInstructions?: string;
  latitude?: number;
  longitude?: number;
  label?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  defaultAddressId?: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  code?: string;
  image?: string;
  backgroundColor?: string;
}
