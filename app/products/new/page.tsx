import { ProductForm } from "@/components/products/product-form"

export const metadata = {
  title: "Create Product",
  description: "Add a new product to your catalog",
}

export default function CreateProductPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="border-b border-border/20 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-1 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Add New Product</h1>
            </div>
            <p className="text-sm md:text-base text-muted-foreground ml-3">Fill in the details below to create a new product in your catalog</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <ProductForm />
      </div>
    </div>
  )
}
