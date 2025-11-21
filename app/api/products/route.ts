import { NextRequest, NextResponse } from "next/server"
import { Product, CreateProductInput, ApiResponse } from "@/lib/types"
import { productsStorage, initializeStorage } from "@/lib/storage"

initializeStorage()

export async function GET() {
  try {
    const productList = Array.from(productsStorage.values())
    return NextResponse.json({
      success: true,
      data: productList,
    } as ApiResponse<Product[]>)
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch products",
      } as ApiResponse,
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateProductInput

    if (!body.title || !body.slug || body.price === undefined) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        } as ApiResponse,
        { status: 400 }
      )
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    productsStorage.set(newProduct._id, newProduct)

    return NextResponse.json(
      {
        success: true,
        data: newProduct,
      } as ApiResponse<Product>,
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create product",
      } as ApiResponse,
      { status: 500 }
    )
  }
}
