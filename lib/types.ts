export interface Product {
  _id: string
  title: string
  slug: string
  price: number
  compareAtPrice: number | null
  images: string[]
  colors: string[]
  sizes: string[]
  description: string
  tags: string[]
  inventory: number
  category: string
  gender: "men" | "women" | "unisex"
  createdAt?: string
  updatedAt?: string
}

export interface CreateProductInput {
  title: string
  slug: string
  price: number
  compareAtPrice?: number | null
  images: string[]
  colors: string[]
  sizes: string[]
  description: string
  tags: string[]
  inventory: number
  category: string
  gender: "men" | "women" | "unisex"
}

export interface ApiResponse<T = any> {
  success?: boolean
  data?: T
  error?: string
}
