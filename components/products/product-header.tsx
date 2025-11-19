import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'

export function ProductHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Products</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your product catalog</p>
      </div>
      <Link href="/products/new">
        <Button className="gap-2">
          <Plus size={18} />
          Add Product
        </Button>
      </Link>
    </div>
  )
}
