"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

export default function ChooseYourWeed() {
  const [activeFilter, setActiveFilter] = useState("flowers")

  const allProducts = [
    {
      id: 1,
      name: "Mix And Match Shatter/Budder 28g (4 X 7G)",
      category: "concentrates",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: "Indica 70%",
      originalPrice: null,
      price: 102.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
      isOutOfStock: true,
    },
    {
      id: 2,
      name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
      category: "flowers",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: "Sativa 100%",
      originalPrice: null,
      price: 80.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
    {
      id: 3,
      name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
      category: "flowers",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: "Sativa 100%",
      originalPrice: 200.0,
      price: 80.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
    {
      id: 4,
      name: "2 Oz Deal Ahi Tuna + Master Tuna",
      category: "flowers",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 89,
      strain: null,
      originalPrice: 200.0,
      price: 120.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "Best Seller",
    },
    {
      id: 5,
      name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
      category: "flowers",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: null,
      originalPrice: null,
      price: 80.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
    {
      id: 6,
      name: "2 Oz Deal Ahi Tuna + Master Tuna",
      category: "flowers",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 89,
      strain: null,
      originalPrice: 200.0,
      price: 110.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "Best Seller",
    },
    {
      id: 7,
      name: "Mix And Match Shatter/Budder 28g (4 X 7G)",
      category: "concentrates",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: null,
      originalPrice: 200.0,
      price: 102.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
    {
      id: 8,
      name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
      category: "flowers",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: null,
      originalPrice: null,
      price: 80.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
  ]

  const mushroomProducts = [
    {
      id: 9,
      name: "Golden Teacher Mushrooms",
      category: "mushrooms",
      image: "/assets/img/product-1.png",
      rating: 4.8,
      reviews: 92,
      strain: "Psilocybe",
      originalPrice: 150.0,
      price: 95.0,
      weights: ["3.5g", "7g", "14g"],
      badge: "Popular",
    },
    {
      id: 10,
      name: "Blue Meanie Mushrooms",
      category: "mushrooms",
      image: "/assets/img/product-1.png",
      rating: 4.7,
      reviews: 78,
      strain: "Panaeolus",
      originalPrice: 180.0,
      price: 120.0,
      weights: ["3.5g", "7g", "14g"],
      badge: null,
    },
  ]

  const edibleProducts = [
    {
      id: 11,
      name: "THC Gummies Mixed Berry",
      category: "edibles",
      image: "/assets/img/product-1.png",
      rating: 4.5,
      reviews: 156,
      strain: "10mg THC",
      originalPrice: 60.0,
      price: 45.0,
      weights: ["Pack"],
      badge: "New",
    },
    {
      id: 12,
      name: "Cannabis Chocolate Bar",
      category: "edibles",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 203,
      strain: "100mg THC",
      originalPrice: 40.0,
      price: 30.0,
      weights: ["Bar"],
      badge: null,
    },
  ]

  const getFilteredProducts = () => {
    switch (activeFilter) {
      case "flowers":
        return allProducts.filter((p) => p.category === "flowers")
      case "mushrooms":
        return mushroomProducts
      case "concentrates":
        return allProducts.filter((p) => p.category === "concentrates")
      case "edibles":
        return edibleProducts
      case "shop-all":
        return [...allProducts, ...mushroomProducts, ...edibleProducts]
      default:
        return allProducts.filter((p) => p.category === "flowers")
    }
  }




  const ProductCard = ({ product }) => (
    <Card className="bg-gray-100 border-0 hover:shadow-lg transition-shadow duration-300 h-full">
      <CardContent className="p-4 flex flex-col h-full">
        <div className="relative mb-4">
          {product.badge && (
            <Badge className="absolute top-2 right-2 bg-yellow-500 text-black font-medium z-10 text-xs">
              {product.badge}
            </Badge>
          )}
          {product.isOutOfStock && (
            <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center z-10">
              <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-medium">Out of Stock</span>
            </div>
          )}
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-36 h-36 mx-auto object-cover rounded-lg"
          />
        </div>

        <div className="text-center space-y-3 flex-1 flex flex-col">
          <h3 className="font-medium text-gray-900 text-sm leading-tight flex-1">{product.name}</h3>

          <div className="flex items-center justify-center gap-2">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium ml-1">{product.rating}/5</span>
            </div>
            <span className="text-gray-400 text-sm">{product.reviews}</span>
          </div>

          {product.strain && <p className="text-sm text-gray-600">{product.strain}</p>}

          <div className="flex items-center justify-center gap-2">
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="text-red-600 font-bold text-lg">${product.price.toFixed(2)}</span>
          </div>

          <div className="flex justify-center gap-2 mb-4 flex-wrap">
            {product.weights.map((weight) => (
              <Button key={weight} variant="outline" size="sm" className="text-xs px-3 py-1 h-auto bg-white">
                {weight}
              </Button>
            ))}
          </div>

          <Button
            className="w-full bg-primary hover:bg-primary text-white font-medium mt-auto"
            disabled={product.isOutOfStock}
          >
            {product.isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">CHOOSE YOUR WEED</h2>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <span className="text-gray-600 font-medium mr-4 flex items-center">Filter by Interest</span>
            <Button
              variant={activeFilter === "flowers" ? "default" : "outline"}
              onClick={() => setActiveFilter("flowers")}
              className={`rounded-full px-6 ${
                activeFilter === "flowers"
                  ? "bg-primary text-white hover:bg-primary"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Flowers
            </Button>
            <Button
              variant={activeFilter === "mushrooms" ? "default" : "outline"}
              onClick={() => setActiveFilter("mushrooms")}
              className={`rounded-full px-6 ${
                activeFilter === "mushrooms"
                  ? "bg-primary text-white hover:bg-primary"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Mushrooms
            </Button>
            <Button
              variant={activeFilter === "concentrates" ? "default" : "outline"}
              onClick={() => setActiveFilter("concentrates")}
              className={`rounded-full px-6 ${
                activeFilter === "concentrates"
                  ? "bg-primary text-white hover:bg-primary"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Concentrates
            </Button>
            <Button
              variant={activeFilter === "edibles" ? "default" : "outline"}
              onClick={() => setActiveFilter("edibles")}
              className={`rounded-full px-6 ${
                activeFilter === "edibles"
                  ? "bg-primary text-white hover:bg-primary"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Edibles
            </Button>
            <Button
              variant={activeFilter === "shop-all" ? "default" : "outline"}
              onClick={() => setActiveFilter("shop-all")}
              className={`rounded-full px-6 ${
                activeFilter === "shop-all"
                  ? "bg-primary text-white hover:bg-primary"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Shop All Weed
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {getFilteredProducts().map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-primary text-primary hover:bg-green-50 px-8 py-3 rounded-full bg-transparent"
          >
            Load More Products
          </Button>
        </div>
      </div>
    </section>
  )
}
