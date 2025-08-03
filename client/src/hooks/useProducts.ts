import { useQuery } from '@tanstack/react-query';
import { Product, Category, productSchema } from '@shared/schema';
import { z } from 'zod';

const API_BASE = 'https://fakestoreapi.com';

export function useProducts(category?: Category) {
  return useQuery({
    queryKey: ['products', category],
    queryFn: async (): Promise<Product[]> => {
      const url = category 
        ? `${API_BASE}/products/category/${encodeURIComponent(category)}`
        : `${API_BASE}/products`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Validate the API response
      const productsSchema = z.array(productSchema);
      return productsSchema.parse(data);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<Category[]> => {
      const response = await fetch(`${API_BASE}/products/categories`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch categories: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Validate categories
      const categoriesSchema = z.array(z.string());
      const rawCategories = categoriesSchema.parse(data);
      
      // Filter to only include valid categories
      return rawCategories.filter((cat): cat is Category => 
        ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing'].includes(cat)
      );
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}
