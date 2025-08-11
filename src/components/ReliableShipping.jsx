"use client"
import React from 'react'
import { Splide, SplideSlide } from "@splidejs/react-splide"
import "@splidejs/react-splide/css"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star } from "lucide-react"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
export default function ReliableShipping() {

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

    const productCetegory = [
        {
            id: 1,
            name: "Flowers",
            image: "/assets/img/product-1.png",
        },
        {
            id: 2,
            name: "Concentrates",
            image: "/assets/img/product-1.png",
        },
        {
            id: 3,
            name: "Flowers",
            image: "/assets/img/product-1.png",
        },
        {
            id: 4,
            name: "Concentrates",
            image: "/assets/img/product-1.png",
        },
        {
            id: 5,
            name: "Flowers",
            image: "/assets/img/product-1.png",
        },
        {
            id: 6,
            name: "Concentrates",
            image: "/assets/img/product-1.png",
        },
        {
            id: 7,
            name: "Flowers",
            image: "/assets/img/product-1.png",
        },
        {
            id: 8,
            name: "Concentrates",
            image: "/assets/img/product-1.png",
        },
    ]

    const ProductCard = ({ product }) => (
        <Card className="bg-gray-100 border-0 hover:shadow-lg transition-shadow duration-300 h-full  my-2 md:w-[300px] w-[150px] ">
            <CardContent className="p-4 flex flex-col h-full ">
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
        <div>
            <div className='bg-[#f2f6f4]  flex justify-between items-center py-5 px-6  md:px-16 ' >
                <div className='flex items-center justify-center  md:flex-row flex-col gap-4'>
                    <span>
                        <img src="./assets/img/shipping.png" alt="" />
                    </span>
                    <p className='font-semibold text-center'>Reliable Shipping</p>
                </div>

                <div className='flex items-center justify-center md:flex-row flex-col gap-4'>
                    <span>
                        <img src="./assets/img/button-2.png" alt="" />
                    </span>
                    <p className='font-semibold text-center'>You’re Safe With Us</p>
                </div>

                <div className='flex items-center justify-center md:flex-row flex-col gap-4'>
                    <span>
                        <img src="./assets/img/button-3.png" alt="" />
                    </span>
                    <p className='font-semibold text-center'>Best Quality & Pricing</p>
                </div>
            </div>

            <div className="flex justify-between gap-10 items-baseline md:flex-row flex-col  max-w-7xl mx-auto my-16 relative">
                {/* fiter section */}
                <div className='filter md:w-[20%] md:sticky top-20 px-4 md:px-0 hidden md:block' >
                    <h2 className='text-2xl font-semibold'>Filter</h2>

                    {/* product category */}
                    <div className='mt-10 border-t-1 '>
                        <h3 className=' text-gray-300  mt-2'>PRODUCT CATEGORY</h3>

                        <div className=''>
                            {productCetegory.map((category) => (
                                <p className=' text-md mt-2' key={category.id}>{category.name}</p>
                            ))}
                        </div>

                    </div>

                    {/* FILTER BY PRICE */}
                    <div className='mt-10 border-t-1 '>
                        <h3 className=' text-gray-300  mt-2'>FILTER BY PRICE</h3>
                        <div className="flex justify-between items-center">
                            <div className='rounded-full border px-2 h-8 flex items-center justify-center text-sm'>
                                ₹ 0
                            </div>
                            <div className='rounded-full border px-2 h-8 flex items-center justify-center text-sm'>
                                ₹ 500000
                            </div>
                        </div>

                        <div className=''>
                        <input type="range" className='w-full mt-2 '></input>

                        </div>
                    </div>
                    {/* ORDER BY */}
                    <div className='mt-10 border-t-1 '>
                        <h3 className=' text-gray-300  mt-2'>ORDER BY</h3>

                        <div className=''>
                            {productCetegory.map((category) => (
                                <p className=' text-md mt-2' key={category.id}>{category.name}</p>
                            ))}
                        </div>

                    </div>


                    {/* FILTER BY REVIEWS */}
                    <div className='mt-10 border-t-1 '>
                        <h3 className=' text-gray-300  mt-2'>FILTER BY REVIEWSY</h3>

                        <div className=''>
                            {productCetegory.map((category) => (
                                <p className=' text-md mt-2' key={category.id}>{category.name}</p>
                            ))}
                        </div>

                    </div>

                </div>

                {/* product section */}
                <div className='product md:w-[80%]'>
                    <div className='flex px-4 md:px-0'>
                        <h2 className='text-2xl font-semibold'>Shop</h2>
                        <div className='flex items-center gap-2 ml-auto'>

                            <DropdownMenu>
                                <DropdownMenuTrigger className='font-semibold border-1 p-2 rounded-md md:hidden' >Filter</DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem>Price</DropdownMenuItem>
                                    <DropdownMenuItem>Price</DropdownMenuItem>
                                    <DropdownMenuItem>Price</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                        <div className='flex items-center gap-2 ml-auto'>

                            <DropdownMenu>
                                <DropdownMenuTrigger className='font-semibold border-1 p-2 rounded-md' >Sort By Lates</DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem>Price</DropdownMenuItem>
                                    <DropdownMenuItem>Price</DropdownMenuItem>
                                    <DropdownMenuItem>Price</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                    </div>

                    <div className='px-4 md:px-0'>
                        <h3 className='text-2xl font-semibold text-primary my-4'>Cannabis</h3>
                        <p className='text-gray-600'>Here at WestCoastSupply’s “ cannabis section, we showcase the best Indica, Hybrid, and Sativa medical cannabis strain selections at the best prices online. You can be assured that all our strains go through a strict screening process to ensure that all your cannabis needs are top-quality. All of our flowers are sourced from reputable growers, based in British Columbia, Canada. We have hige grade selection comes from growers that produce AAAA+ quality cannabis flowers and have many years of experience in the cannabis industry. You are guaranteed to be receiving high-quality flowers at the best prices online with our unbeatable sales!</p>

                    </div>

                    {/* product slider */}

                    <div className='flex justify-center gap-4 md:justify-between md:gap-1 flex-wrap mt-10'>
                        {allProducts.map((product) => (
                            <ProductCard key={product.id} product={product} c />
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}


