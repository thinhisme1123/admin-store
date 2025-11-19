import { NextRequest, NextResponse } from "next/server"
import { Product, CreateProductInput, ApiResponse } from "@/lib/types"
import { productsStorage, initializeStorage } from "@/lib/storage"

initializeStorage()

// Import from parent route to access shared storage
// const getProducts = () => {
//   const products: Map<string, Product> = new Map()
//   // This would normally fetch from a database
//   // For this example, we'll return a reference to storage
//   return products
// }

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const product = productsStorage.get(id)

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: "Product not found",
        } as ApiResponse,
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: product,
    } as ApiResponse<Product>)
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch product",
      } as ApiResponse,
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = (await request.json()) as Partial<CreateProductInput>

    const product = productsStorage.get(id)

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: "Product not found",
        } as ApiResponse,
        { status: 404 }
      )
    }

    const updatedProduct: Product = {
      ...product,
      ...body,
      id: product.id,
      updatedAt: new Date().toISOString(),
    }

    productsStorage.set(id, updatedProduct)

    return NextResponse.json({
      success: true,
      data: updatedProduct,
    } as ApiResponse<Product>)
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update product",
      } as ApiResponse,
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    const product = productsStorage.get(id)

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: "Product not found",
        } as ApiResponse,
        { status: 404 }
      )
    }

    productsStorage.delete(id)

    return NextResponse.json({
      success: true,
      data: { id },
    } as ApiResponse)
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete product",
      } as ApiResponse,
      { status: 500 }
    )
  }
}
