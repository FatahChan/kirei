import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative bg-muted py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Discover Your Perfect Skincare Routine
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 text-pretty">
            Premium K-beauty products from trusted brands like Skin1004, Dr.Althea, and The Ordinary. Transform your
            skin with our carefully curated collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Shop All Products
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Browse by Category
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
