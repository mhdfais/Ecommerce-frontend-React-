export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

export interface UserData {
  name: string;
  email: string;
  password: string;
}

export interface AuthState {
  isLoggedIn: boolean;
}

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: {
    rate: number;
  };
  quantity: number;
};

export type ProductCardProps = {
  product: Product;
  onAddToCart?: () => void;
  onWishlistToggle?: () => void;
};

export type CartItemProps = {
  product: Product;
  onRemove: () => void;
  increase: () => void;
  decrease: () => void;
};

export interface Cart {
  items: Product[];
}

export type shippingFormData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  zipcode: string;
  city: string;
};
