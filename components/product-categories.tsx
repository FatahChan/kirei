import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    name: "Cleansers",
    description: "Gentle cleansing for all skin types",
    count: 12,
    color: "bg-secondary/20",
  },
  {
    name: "Serums & Ampoules",
    description: "Targeted treatments for specific concerns",
    count: 18,
    color: "bg-primary/20",
  },
  {
    name: "Moisturizers",
    description: "Hydrating creams and lotions",
    count: 8,
    color: "bg-accent/20",
  },
  {
    name: "Toners",
    description: "Balance and prep your skin",
    count: 6,
    color: "bg-muted",
  },
]

export function ProductCategories() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Shop by Category</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect products for your skincare routine
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border"
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-lg ${category.color} mb-4 flex items-center justify-center`}>
                  <div className="w-6 h-6 bg-foreground/20 rounded"></div>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{category.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{category.count} products</span>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                    Browse →
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
