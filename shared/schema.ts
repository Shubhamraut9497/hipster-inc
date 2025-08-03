import { z } from "zod";

export const productSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  description: z.string(),
  category: z.string(),
  image: z.string(),
  rating: z.object({
    rate: z.number(),
    count: z.number()
  })
});

export const categorySchema = z.enum([
  "electronics",
  "jewelery", 
  "men's clothing",
  "women's clothing"
]);

export type Product = z.infer<typeof productSchema>;
export type Category = z.infer<typeof categorySchema>;

export const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export type ContactForm = z.infer<typeof contactFormSchema>;
