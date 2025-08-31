import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string
  image: string
  sizes: Array<{
    size: string
    price: number
  }>
  ingredients: string[]
  skinType: string[]
  benefits: string[]
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const startingPrice = product.sizes[0]?.price || 0

  return (
    <Card className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300 bg-card">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted/30">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <CardContent className="p-4">
          <div className="mb-2">
            <Badge variant="secondary" className="text-xs mb-2 bg-muted text-muted-foreground">
              {product.brand}
            </Badge>
            <h3 className="font-semibold text-card-foreground line-clamp-2 text-sm leading-tight">{product.name}</h3>
          </div>

          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg font-bold text-foreground">EGP {startingPrice}</span>
            </div>
            <p className="text-xs text-muted-foreground">Starting from {product.sizes[0]?.size}</p>
          </div>

          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="sm">
            View Details
          </Button>
        </CardContent>
      </Link>
    </Card>
  )
}
