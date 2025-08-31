"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string
  image: string
  sizes: Array<{ size: string; price: number }>
  ingredients: string[]
  skinType: string[]
  benefits: string[]
}

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Product Image */}
      <div className="space-y-4">
        <div className="aspect-square relative bg-muted rounded-lg overflow-hidden">
          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-contain p-8" />
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
          <h1 className="text-3xl font-bold text-foreground mb-4">{product.name}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
        </div>

        {/* Size Selection */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Size & Price</h3>
          <div className="grid grid-cols-2 gap-3">
            {product.sizes.map((size) => (
              <Card
                key={size.size}
                className={`cursor-pointer transition-colors ${
                  selectedSize.size === size.size ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
                }`}
                onClick={() => setSelectedSize(size)}
              >
                <CardContent className="p-4 text-center">
                  <div className="font-medium">{size.size}</div>
                  <div className="text-lg font-bold text-primary">EGP {size.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button size="lg" className="w-full">
          Add to Cart - EGP {selectedSize.price}
        </Button>

        <Separator />

        {/* Product Details */}
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Key Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ingredient) => (
                <Badge key={ingredient} variant="secondary">
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Skin Type</h3>
            <div className="flex flex-wrap gap-2">
              {product.skinType.map((type) => (
                <Badge key={type} variant="outline">
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Benefits</h3>
            <div className="flex flex-wrap gap-2">
              {product.benefits.map((benefit) => (
                <Badge key={benefit} variant="default">
                  {benefit}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
