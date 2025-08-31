"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function ProductFilters() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="all" className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="all-categories" />
              <Label htmlFor="all-categories">All Products</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Cleansers" id="cleansers" />
              <Label htmlFor="cleansers">Cleansers</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Serums & Ampoules" id="serums" />
              <Label htmlFor="serums">Serums & Ampoules</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Moisturizers" id="moisturizers" />
              <Label htmlFor="moisturizers">Moisturizers</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Toners" id="toners" />
              <Label htmlFor="toners">Toners</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Brands</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="all" className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="all-brands" />
              <Label htmlFor="all-brands">All Brands</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Skin1004" id="skin1004" />
              <Label htmlFor="skin1004">Skin1004</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Dr.Althea" id="dr-althea" />
              <Label htmlFor="dr-althea">Dr.Althea</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="The Ordinary" id="the-ordinary" />
              <Label htmlFor="the-ordinary">The Ordinary</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  )
}
