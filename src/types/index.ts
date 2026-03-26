export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  metal: string;
  weight: string;
  image: string;
  images?: string[];
  badge?: "New" | "Bestseller" | "Limited" | "Sale";
  description: string;
  materials?: string;
  care?: string;
  shipping?: string;
  inStock?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedMetal?: string;
  selectedSize?: string;
}
