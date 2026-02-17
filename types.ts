
export type Category = 'Men' | 'Women' | 'New Arrivals' | 'Best Sellers' | 'All';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin?: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'SUCCESS';
  createdAt: string;
  billingDetails: {
    name: string;
    address: string;
    phone: string;
    email: string;
    paymentMethod: string;
  };
}
