"use client"

import { useState, useEffect } from "react"
import { useParams } from 'next/navigation'
import { Product } from "@/lib/types"
import { productService } from "@/lib/product-service"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { useToast } from "@/hooks/use-toast"

export default function ProductDetailsPage() {
  const params = useParams()
  const id = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await productService.getById(id)
        console.log(123);
        
        console.log(data);
        
        setProduct(data)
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
    loadProduct()
  }, [id, toast])

  if (loading) return <div className="text-center py-12">Loading...</div>
  if (!product) return <div className="text-center py-12">Product not found</div>

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        <Link href="/products" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Images */}
          <Card className="p-6">
            <img
              src={product.images[0] || "/placeholder.svg"}
              alt={product.title}
              className="w-full h-auto rounded-lg object-cover"
            />
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mt-4">
                {product.images.map((img, idx) => (
                  <img key={idx} src={img || "/placeholder.svg"} alt={`${product.title} ${idx + 1}`} className="rounded-lg object-cover" />
                ))}
              </div>
            )}
          </Card>

          {/* Details */}
          <Card className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{product.title}</h1>
              <p className="text-sm text-muted-foreground mt-1">{product.slug}</p>
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</span>
                {product.compareAtPrice && (
                  <span className="text-lg line-through text-muted-foreground">${product.compareAtPrice.toFixed(2)}</span>
                )}
              </div>
            </div>

            <div className="border-t border-border/30 pt-4">
              <p className="text-foreground">{product.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-border/30 pt-4">
              <div>
                <p className="text-sm text-muted-foreground">Inventory</p>
                <p className="text-lg font-semibold text-foreground">{product.inventory} units</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="text-lg font-semibold text-foreground capitalize">{product.category}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gender</p>
                <p className="text-lg font-semibold text-foreground capitalize">{product.gender}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sizes Available</p>
                <p className="text-lg font-semibold text-foreground">{product.sizes.length}</p>
              </div>
            </div>

            {product.colors.length > 0 && (
              <div className="border-t border-border/30 pt-4">
                <p className="text-sm text-muted-foreground mb-2">Colors</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm capitalize"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.sizes.length > 0 && (
              <div className="border-t border-border/30 pt-4">
                <p className="text-sm text-muted-foreground mb-2">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span key={size} className="px-3 py-1 bg-muted text-foreground rounded-md text-sm">
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.tags.length > 0 && (
              <div className="border-t border-border/30 pt-4">
                <p className="text-sm text-muted-foreground mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3 border-t border-border/30 pt-4">
              <Link href={`/products/${product._id}/edit`} className="flex-1">
                <Button className="w-full">Edit Product</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
