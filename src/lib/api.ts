const BASE_URL = 'https://dummyjson.com';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  reviews: Review[];
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export async function getProducts(params?: {
  limit?: number;
  skip?: number;
  select?: string;
  sortBy?: string;
  order?: string;
  q?: string;
}): Promise<ProductsResponse> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set('limit', String(params.limit));
  if (params?.skip) searchParams.set('skip', String(params.skip));
  if (params?.select) searchParams.set('select', params.select);
  if (params?.sortBy) searchParams.set('sortBy', params.sortBy);
  if (params?.order) searchParams.set('order', params.order);

  const url = params?.q
    ? `${BASE_URL}/products/search?q=${encodeURIComponent(params.q)}&${searchParams}`
    : `${BASE_URL}/products?${searchParams}`;

  const res = await fetch(url, { next: { revalidate: 3600 } });
  return res.json();
}

export async function getProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, { next: { revalidate: 3600 } });
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/products/categories`, { next: { revalidate: 86400 } });
  return res.json();
}

export async function getProductsByCategory(category: string, params?: {
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: string;
}): Promise<ProductsResponse> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set('limit', String(params.limit));
  if (params?.skip) searchParams.set('skip', String(params.skip));
  if (params?.sortBy) searchParams.set('sortBy', params.sortBy);
  if (params?.order) searchParams.set('order', params.order);

  const res = await fetch(`${BASE_URL}/products/category/${encodeURIComponent(category)}?${searchParams}`, {
    next: { revalidate: 3600 },
  });
  return res.json();
}
