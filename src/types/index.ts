export interface Category {
  id: string;
  title: string;
  image: string;
  // products: Product[];
  _count: { products: number }
}

export interface ProductImage {
  id: string;
  imageUrl: string;
  productId: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: ProductImage[];
  categoryId: string;
  category?: Category; 
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface ContactAdminRequest {
  productId: number;
  name: string;
  phone: string;
  message?: string;
}
