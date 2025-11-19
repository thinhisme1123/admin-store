"use client"

import { useState, useEffect } from "react"
import { Product } from "@/lib/types"
import { productService } from "@/lib/product-service"
import { ProductHeader } from "@/components/products/product-header"
import { ProductTable } from "@/components/products/product-table"
import { useToast } from "@/hooks/use-toast"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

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
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    try {
      await productService.delete(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      toast({ title: "Product deleted successfully" })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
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
