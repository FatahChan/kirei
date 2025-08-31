import { ProductCard } from "@/components/product-card"

const featuredProducts = [
  {
    id: 1,
    name: "Tone Brightening Capsule Ampoule",
    brand: "Skin1004",
    price: 200,
    originalPrice: null,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-08-31-14-29-51.jpg-XunzI5JDM1bSTa7Me6G3uGpvNEKBWy.jpeg",
    sizes: [
      { size: "15ml", price: 200 },
      { size: "30ml", price: 390 },
      { size: "50ml", price: 640 },
      { size: "100ml", price: 1000 },
    ],
  },
  {
    id: 2,
    name: "Centella Light Cleansing Oil",
    brand: "Skin1004",
    price: 120,
    originalPrice: null,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-08-31-14-29-51.jpg-Hslj6vC2ziejfbsXRsZ0n7PQquoLHH.jpeg",
    sizes: [
      { size: "15ml", price: 120 },
      { size: "30ml", price: 230 },
      { size: "50ml", price: 380 },
      { size: "200ml", price: 1100 },
    ],
  },
  {
    id: 3,
    name: "Centella Ampoule Foam",
    brand: "Skin1004",
    price: 140,
    originalPrice: null,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-08-31-14-29-52.jpg-tEy1h5LHXdaoawgqK9XyEvzjGsshDt.jpeg",
    sizes: [
      { size: "15ml", price: 140 },
      { size: "30ml", price: 260 },
      { size: "50ml", price: 430 },
      { size: "125ml", price: 800 },
    ],
  },
  {
    id: 4,
    name: "Poremizing Fresh Ampoule",
    brand: "Skin1004",
    price: 220,
    originalPrice: null,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-08-31-14-29-51.jpg-M9ZzIjTzXTwiEGv3NR2RBCWilMwTSH.jpeg",
    sizes: [
      { size: "15ml", price: 220 },
      { size: "30ml", price: 430 },
      { size: "50ml", price: 690 },
      { size: "100ml", price: 1100 },
    ],
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Featured Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular skincare essentials, loved by customers worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
