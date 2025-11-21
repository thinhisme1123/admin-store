// Client-side product service for API calls
import { Product, CreateProductInput, ApiResponse } from "./types";

class ProductService {
  private baseUrl = process.env.NEXT_API_BASE_URL || "http://localhost:3001";

  async getAll(): Promise<Product[]> {
    const response = await fetch(`${this.baseUrl}/product/get-all-products`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<Product[]> = await response.json();

    if (data.success === false) {
      throw new Error(data.error || "Failed to fetch products");
    }

    return data.data || [];
  }

  async getById(id: string): Promise<Product> {
    const response = await fetch(
      `${this.baseUrl}/product/get-product-by-id/${id}`
    );
    const data: ApiResponse<Product> = await response.json();
    if (data.success === false) {
      throw new Error(data.error || "Failed to fetch products");
    }
    return data.data!;
  }

  async create(input: CreateProductInput): Promise<Product> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const data: ApiResponse<Product> = await response.json();
    if (!data.success)
      throw new Error(data.error || "Failed to create product");
    return data.data!;
  }

  async update(
    id: string,
    input: Partial<CreateProductInput>
  ): Promise<Product> {
    const response = await fetch(`${this.baseUrl}/product/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const data: ApiResponse<Product> = await response.json();
    if (data.success === false)
      throw new Error(data.error || "Failed to update product");
    return data.data!;
  }

  async delete(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/product/delete/${id}`, {
      method: "DELETE",
    });
    const data: ApiResponse = await response.json();
    if (data.success === false)
      throw new Error(data.error || "Failed to delete product");
  }
}

export const productService = new ProductService();
