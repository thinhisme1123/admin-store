import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Package, BarChart3, Settings, Zap } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold tracking-tight text-foreground mb-4">
            Product Management System
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            A clean, modern CRUD application for managing your product catalog with ease
          </p>
          <Link href="/products">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <Card className="p-6 text-center hover:border-primary/50 transition-colors">
            <Package className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Complete CRUD</h3>
            <p className="text-sm text-muted-foreground">Create, read, update, and delete products</p>
          </Card>
          <Card className="p-6 text-center hover:border-primary/50 transition-colors">
            <BarChart3 className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Rich Data</h3>
            <p className="text-sm text-muted-foreground">Manage multiple attributes per product</p>
          </Card>
          <Card className="p-6 text-center hover:border-primary/50 transition-colors">
            <Zap className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Fast Performance</h3>
            <p className="text-sm text-muted-foreground">Optimized for speed and responsiveness</p>
          </Card>
          <Card className="p-6 text-center hover:border-primary/50 transition-colors">
            <Settings className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Clean Architecture</h3>
            <p className="text-sm text-muted-foreground">Well-organized, scalable codebase</p>
          </Card>
        </div>

        {/* CTA */}
        <Card className="p-12 text-center bg-muted/30 border-primary/20">
          <h2 className="text-3xl font-bold text-foreground mb-3">Ready to manage your products?</h2>
          <p className="text-muted-foreground mb-6">Start building your product catalog today</p>
          <Link href="/products">
            <Button size="lg">Go to Dashboard</Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
