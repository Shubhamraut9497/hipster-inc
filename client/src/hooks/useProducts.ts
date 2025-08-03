import { useQuery } from '@tanstack/react-query';
import { Product, Category, productSchema, categorySchema } from '@shared/schema';
import { z } from 'zod';

const API_BASE = 'https://fakestoreapi.com';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Mock Product 1",
    price: 99.99,
    description: "This is a mock product.",
    category: "electronics",
    image: "",
    rating: { rate: 4.5, count: 120 }
  },
  // Add more mock products as needed
];

const MOCK_CATEGORIES: Category[] = [
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing"
];

export function useProducts(category?: Category) {
  return useQuery({
    queryKey: ['products', category],
    queryFn: async (): Promise<Product[]> => {
      try {
        const url = category 
          ? `${API_BASE}/products/category/${encodeURIComponent(category)}`
          : `${API_BASE}/products`;
        const response = await fetch(url);
     
        if (!response.ok) throw new Error();
        const data = await response.json();
           console.log("useProduct",data)
        if (!Array.isArray(data)) throw new Error();
        const productsSchema = z.array(productSchema);
        return productsSchema.parse(data);
      } catch (error) {
        console.warn('FakeStore API failed, using mock products.');
        // Filter mock products by category if needed
        const filtered = category
          ? MOCK_PRODUCTS.filter(p => p.category === category)
          : MOCK_PRODUCTS;
        return filtered;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      try {
        const response = await fetch(`${API_BASE}/products/categories`);
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error();
        const categoriesSchema = z.array(z.string());
        const rawCategories = categoriesSchema.parse(data);
        return rawCategories.filter((cat): cat is Category => {
          try {
            categorySchema.parse(cat);
            return true;
          } catch {
            return false;
          }
        });
      } catch (error) {
        console.warn('FakeStore API failed, using mock categories.');
        return MOCK_CATEGORIES;
      }
    },
    staleTime: 10 * 60 * 1000,
    retry: 0,
  });
}