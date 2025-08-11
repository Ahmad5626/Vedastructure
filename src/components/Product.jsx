"use client"

import { Splide, SplideSlide } from "@splidejs/react-splide"
import "@splidejs/react-splide/css"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star } from "lucide-react"

export default function ProductShowcase() {
  const products = [
    {
      id: 1,
      name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
      category: "FLOWER",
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
      id: 2,
      name: "Mix And Match Shatter/Budder",
      category: "CONCENTRATES",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: "Indica 70%",
      originalPrice: 200.0,
      price: 102.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
    {
      id: 3,
      name: "2 Oz Deal Ahi Tuna + Maste Tuna",
      category: "FLOWER",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 135,
      strain: null,
      originalPrice: 200.0,
      price: 120.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "$80 online",
    },
    {
      id: 4,
      name: "Premium OG Kush",
      category: "FLOWER",
      image: "/assets/img/product-1.png",
      rating: 4.8,
      reviews: 89,
      strain: "Indica 80%",
      originalPrice: 150.0,
      price: 95.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: null,
    },
    {
      id: 5,
      name: "Blue Dream Special",
      category: "FLOWER",
      image: "/assets/img/product-1.png",
      rating: 4.7,
      reviews: 203,
      strain: "Hybrid 60%",
      originalPrice: 180.0,
      price: 110.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "Popular",
    },
    {
      id: 6,
      name: "Rosin Collection",
      category: "CONCENTRATES",
      image: "/assets/img/product-1.png",
      rating: 4.9,
      reviews: 156,
      strain: "Sativa 90%",
      originalPrice: 250.0,
      price: 175.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "New",
    },
  ]

  const bundleProducts = [
    {
      id: 7,
      name: "Starter Bundle Pack",
      category: "BUNDLE",
      image: "/assets/img/product-1.png",
      rating: 4.5,
      reviews: 78,
      strain: "Mixed",
      originalPrice: 300.0,
      price: 199.0,
      weights: ["Bundle"],
      badge: "Save 30%",
    },
    {
      id: 8,
      name: "Premium Mix & Match",
      category: "BUNDLE",
      image: "/assets/img/product-1.png",
      rating: 4.8,
      reviews: 124,
      strain: "Various",
      originalPrice: 400.0,
      price: 280.0,
      weights: ["Bundle"],
      badge: "Best Value",
    },
    {
      id: 9,
      name: "Concentrate Combo",
      category: "BUNDLE",
      image: "/assets/img/product-1.png",
      rating: 4.6,
      reviews: 92,
      strain: "Mixed",
      originalPrice: 350.0,
      price: 245.0,
      weights: ["Bundle"],
      badge: "Limited",
    },
  ]

  const saleProducts = [
    {
      id: 10,
      name: "Clearance Special",
      category: "FLOWER",
      image: "/assets/img/product-1.png",
      rating: 4.3,
      reviews: 67,
      strain: "Indica 75%",
      originalPrice: 120.0,
      price: 65.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "50% OFF",
    },
    {
      id: 11,
      name: "End of Season Sale",
      category: "CONCENTRATES",
      image: "/assets/img/product-1.png",
      rating: 4.4,
      reviews: 89,
      strain: "Sativa 85%",
      originalPrice: 160.0,
      price: 89.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "Flash Sale",
    },
    {
      id: 12,
      name: "Weekly Deal",
      category: "FLOWER",
      image: "/assets/img/product-1.png",
      rating: 4.5,
      reviews: 134,
      strain: "Hybrid 50%",
      originalPrice: 140.0,
      price: 95.0,
      weights: ["28g", "1/2lb", "1/4lb"],
      badge: "This Week",
    },
  ]

  const splideOptions = {
    type: "loop",
    perPage: 3,
    perMove: 1,
    gap: "1.5rem",
    pagination: true,
    arrows: true,
    breakpoints: {
      1024: {
        perPage: 2,
      },
      768: {
        perPage: 1,
      },
    },
  }

  const ProductCard = ({ product }) => (
    <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300 h-full">
      <CardContent className=" flex flex-col h-full">
        <div className="relative mb-2">
          {product.badge && (
            <Badge className="absolute top-2 right-2 bg-yellow-500 text-black font-medium z-10">{product.badge}</Badge>
          )}
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-36 h-36 object-cover rounded-lg mb-4  mx-auto"
          />
        </div>

        <div className="text-center space-y-3 flex-1 flex flex-col">
          <p className="text-gray-500 text-xs uppercase tracking-wide">{product.category}</p>

          <h3 className="font-medium text-gray-900 text-sm leading-tight flex-1">{product.name}</h3>

          <div className="flex items-center justify-center gap-2">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium ml-1">{product.rating}/5</span>
            </div>
            <span className="text-gray-400 text-sm">{product.reviews} Reviews</span>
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
              <Button key={weight} variant="outline" size="sm" className="text-xs px-3 py-1 h-auto bg-transparent">
                {weight}
              </Button>
            ))}
          </div>

          <Button className="w-full primary hover:primary text-white font-medium mt-auto">Add to Cart</Button>
        </div>
      </CardContent>
    </Card>
  )

  const ProductSlider = ({ products }) => (
    <Splide options={splideOptions} className="product-slider">
      {products.map((product) => (
        <SplideSlide key={product.id}>
          <ProductCard product={product} />
        </SplideSlide>
      ))}
    </Splide>
  )

  return (
    <section className="py-12 bg-gray-50">
       <div className='my-20 text-center max-w-4xl mx-auto'>

                <h1 className='text-5xl font-bold '>BEST DISPENSARY TO BUY WEED ONLINE IN CANADA</h1>

            </div>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Side - Best Sellers Card */}
     
     <div className="lg:col-span-1">
            <div className="primary text-white h-full">
             <img src="./assets/img/Card.png" className="w-full h-full object-cover rounded-2xl"></img>
            </div>
          </div>
          {/* Right Side - Product Slider */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="best-sellers" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-white">
                <TabsTrigger
                  value="best-sellers"
                  className="data-[state=active]:bg-green-100 data-[state=active]:text-primary data-[state=active]:border-primary border-2 border-transparent rounded-full"
                >
                  Best Sellers
                </TabsTrigger>
                <TabsTrigger
                  value="bundles"
                  className="data-[state=active]:bg-green-100 data-[state=active]:text-primary data-[state=active]:border-primary border-2 border-transparent rounded-full"
                >
                  Bundles & Promotions
                </TabsTrigger>
                <TabsTrigger
                  value="sale"
                  className="data-[state=active]:bg-green-100 data-[state=active]:text-primary data-[state=active]:border-primary border-2 border-transparent rounded-full"
                >
                  On Sale
                </TabsTrigger>
              </TabsList>

              <TabsContent value="best-sellers">
                <ProductSlider products={products} />
              </TabsContent>

              <TabsContent value="bundles">
                <ProductSlider products={bundleProducts} />
              </TabsContent>

              <TabsContent value="sale">
                <ProductSlider products={saleProducts} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .product-slider .splide__pagination {
          bottom: -3rem;
        }
        
        .product-slider .splide__pagination__page {
          background: #d1d5db;
          width: 8px;
          height: 8px;
          margin: 0 4px;
        }
        
        .product-slider .splide__pagination__page.is-active {
          background: #16a34a;
        }
        
        .product-slider .splide__arrow {
          background: white;
          border: 1px solid #e5e7eb;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          width: 40px;
          height: 40px;
        }
        
        .product-slider .splide__arrow:hover {
          background: #f9fafb;
        }
        
        .product-slider .splide__arrow svg {
          fill: #374151;
        }
        
        .product-slider .splide__arrow--prev {
          left: -20px;
        }
        
        .product-slider .splide__arrow--next {
          right: -20px;
        }
        
        .product-slider .splide__arrow:disabled {
          opacity: 0.5;
        }
        
        @media (max-width: 1024px) {
          .product-slider .splide__arrow--prev {
            left: -10px;
          }
          
          .product-slider .splide__arrow--next {
            right: -10px;
          }
        }
        
        @media (max-width: 768px) {
          .product-slider .splide__arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
