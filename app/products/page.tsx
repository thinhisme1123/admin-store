"use client"

import { useState, useEffect } from "react"
import { Product } from "@/lib/types"
import { productService } from "@/lib/product-service"
import { ProductHeader } from "@/components/products/product-header"
import { ProductTable } from "@/components/products/product-table"
import { toast } from "react-toastify"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const data = await productService.getAll()
      console.log(123);
      console.log("load data:",data);
      setProducts(data)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await productService.delete(id)
      setProducts((prev) => prev.filter((p) => p._id !== id))
      console.log("Delete Success");
      
      toast.success("Product deleted successfully!")
    } catch (error: any) {
      console.log("Xoa loi");
      
      toast.error(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <ProductHeader />
        <div className="mt-8">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading products...</p>
            </div>
          ) : (
            <ProductTable products={products} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  )
}
