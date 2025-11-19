// Shared in-memory storage for products (temporary solution)
// In production, replace with a database like Supabase or Neon
import { Product } from "./types"

export const productsStorage = new Map<string, Product>()

// Initialize with sample data
export function initializeStorage() {
  if (productsStorage.size === 0) {
    const sampleProducts: Product[] = [
      {
        id: "1",
        title: "Classic Cotton T-Shirt",
        slug: "classic-cotton-tshirt",
        price: 29.99,
        compareAtPrice: 39.99,
        images: ["/white-tshirt.png"],
        colors: ["white", "black", "navy"],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        description: "Comfortable and versatile cotton t-shirt perfect for everyday wear.",
        tags: ["casual", "cotton", "summer"],
        inventory: 150,
        category: "tops",
        gender: "unisex",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Premium Denim Jeans",
        slug: "premium-denim-jeans",
        price: 79.99,
        compareAtPrice: 99.99,
        images: ["/blue-jeans.jpg"],
        colors: ["indigo", "black", "light-wash"],
        sizes: ["28", "30", "32", "34", "36"],
        description: "High-quality denim jeans with perfect fit and durability.",
        tags: ["denim", "jeans", "classic"],
        inventory: 85,
        category: "bottoms",
        gender: "men",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]
    sampleProducts.forEach((p) => productsStorage.set(p.id, p))
  }
}
