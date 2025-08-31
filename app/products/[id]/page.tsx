import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/product-detail"
import productsData from "@/data/products.json"

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = productsData.products.find((p) => p.id === params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductDetail product={product} />
      </div>
    </div>
  )
}

export function generateStaticParams() {
  return productsData.products.map((product) => ({
    id: product.id,
  }))
}
