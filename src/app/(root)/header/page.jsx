"use client"

import { useState } from "react"
import { Search, ShoppingCart, ChevronDown, User, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <div className="w-full">
      {/* Promotional Banner */}
      <div className="bg-primary text-white py-3 px-4 text-center text-sm">
        <span className="font-medium">Book online Pooja services and get 10% off</span>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="text-green-700 font-bold text-lg">
                <img src="./assets/img/logo.png" alt="Logo" className="h-12" />
              </div>
            </div>

            {/* Search Bar - Hidden on mobile, shown on tablet+ */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Input type="text" placeholder="Search" className="w-full pr-12 border-gray-300" />
                <Button className="absolute right-0 top-0 bg-primary text-white rounded-md px-3">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Desktop Account and Cart */}
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-1 text-gray-700 hover:text-primary cursor-pointer">
                <User className="w-4 h-4" />
                <span className="text-sm">Your Account</span>
              </div>
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-primary cursor-pointer" />
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </div>
            </div>

            {/* Mobile Menu Button and Cart */}
            <div className="flex md:hidden items-center space-x-4">
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-primary cursor-pointer" />
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-primary"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <Input type="text" placeholder="Search" className="w-full pr-12 border-gray-300" />
              <Button className="absolute right-0 top-0 bg-primary text-white rounded-md px-3">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Menu */}
        <div className="hidden md:block border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <nav className="flex items-center space-x-12 py-3 justify-center">
              <a href="#" className="text-gray-700 hover:text-primary font-medium">
                Shop All
              </a>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-primary font-medium">
                  <span>Flower</span>
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Indica</DropdownMenuItem>
                  <DropdownMenuItem>Sativa</DropdownMenuItem>
                  <DropdownMenuItem>Hybrid</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <a href="#" className="text-gray-700 hover:text-primary font-medium">
                Edibles
              </a>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-primary font-medium">
                  <span>Concentrates</span>
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Shatter</DropdownMenuItem>
                  <DropdownMenuItem>Wax</DropdownMenuItem>
                  <DropdownMenuItem>Live Resin</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <a href="#" className="text-gray-700 hover:text-primary font-medium">
                Mushrooms
              </a>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-primary font-medium">
                  <span>Promotions/Bundles</span>
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Weekly Deals</DropdownMenuItem>
                  <DropdownMenuItem>Bundle Packs</DropdownMenuItem>
                  <DropdownMenuItem>Clearance</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-primary font-medium">
                  <span>Support</span>
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Contact Us</DropdownMenuItem>
                  <DropdownMenuItem>FAQ</DropdownMenuItem>
                  <DropdownMenuItem>Shipping Info</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <a href="#" className="text-gray-700 hover:text-primary font-medium">
                Rewards
              </a>

              <a href="#" className="text-gray-700 hover:text-primary font-medium">
                Blog
              </a>
            </nav>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Account Link */}
              <div className="flex items-center space-x-2 text-gray-700 hover:text-primary cursor-pointer py-2 border-b border-gray-100">
                <User className="w-4 h-4" />
                <span className="text-sm font-medium">Your Account</span>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="space-y-4">
                <a href="#" className="block text-gray-700 hover:text-primary font-medium py-2">
                  Shop All
                </a>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center justify-between w-full text-gray-700 hover:text-primary font-medium py-2">
                    <span>Flower</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    <DropdownMenuItem>Indica</DropdownMenuItem>
                    <DropdownMenuItem>Sativa</DropdownMenuItem>
                    <DropdownMenuItem>Hybrid</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <a href="#" className="block text-gray-700 hover:text-primary font-medium py-2">
                  Edibles
                </a>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center justify-between w-full text-gray-700 hover:text-primary font-medium py-2">
                    <span>Concentrates</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    <DropdownMenuItem>Shatter</DropdownMenuItem>
                    <DropdownMenuItem>Wax</DropdownMenuItem>
                    <DropdownMenuItem>Live Resin</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <a href="#" className="block text-gray-700 hover:text-primary font-medium py-2">
                  Mushrooms
                </a>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center justify-between w-full text-gray-700 hover:text-primary font-medium py-2">
                    <span>Promotions/Bundles</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    <DropdownMenuItem>Weekly Deals</DropdownMenuItem>
                    <DropdownMenuItem>Bundle Packs</DropdownMenuItem>
                    <DropdownMenuItem>Clearance</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center justify-between w-full text-gray-700 hover:text-primary font-medium py-2">
                    <span>Support</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    <DropdownMenuItem>Contact Us</DropdownMenuItem>
                    <DropdownMenuItem>FAQ</DropdownMenuItem>
                    <DropdownMenuItem>Shipping Info</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <a href="#" className="block text-gray-700 hover:text-primary font-medium py-2">
                  Rewards
                </a>

                <a href="#" className="block text-gray-700 hover:text-primary font-medium py-2">
                  Blog
                </a>
              </nav>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
