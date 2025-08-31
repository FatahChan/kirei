"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "./product-card"
import productsData from "@/data/products.json"

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")

  const filteredProducts = useMemo(() => {
    return productsData.products.filter((product) => {
      const categoryMatch = selectedCategory === "all" || product.category === selectedCategory
      const brandMatch = selectedBrand === "all" || product.brand === selectedBrand
      return categoryMatch && brandMatch
    })
  }, [selectedCategory, selectedBrand])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
