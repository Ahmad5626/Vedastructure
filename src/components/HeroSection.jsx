"use client"

import { Splide, SplideSlide } from "@splidejs/react-splide"
import "@splidejs/react-splide/css"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Phone, Calendar, Gift, ArrowRight } from "lucide-react"

export default function SpiritualHeroSlider() {
  const slides = [
    {
      id: 1,
      backgroundImage: "/assets/img/banner-1.jpg",
      badge: "🕉️ Traditional Puja Services",
      title: "Divine Blessings",
      subtitle: "Authentic Puja Ceremonies",
      description:
        "Experience the power of traditional Hindu rituals with our expert pandits. Book online puja services and receive divine blessings at your doorstep.",
      features: ["Rudraksha Beads", "Sacred Gemstones", "Spiritual Jewelry"],
      primaryCta: "Book Puja Now",
      secondaryCta: "View Services",
      offer: "Get 10% off on your first booking",
    },
    {
      id: 2,
      backgroundImage: "/assets/img/banner-2.jpg",
      badge: "🪷 Spiritual Wellness",
      title: "Inner Peace",
      subtitle: "Sacred Healing Products",
      description:
        "Discover ancient wisdom through our collection of authentic spiritual products. Find peace, prosperity, and spiritual growth with sacred items.",
      features: ["Crystal Healing", "Meditation Beads", "Sacred Stones"],
      primaryCta: "Shop Products",
      secondaryCta: "Learn More",
      offer: "Free consultation with every purchase",
    },
  ]

  const splideOptions = {
    type: "loop",
    perPage: 1,
    perMove: 1,
    pagination: true,
    arrows: true,
    autoplay: true,
    interval: 6000,
    pauseOnHover: true,
    speed: 1200,
    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
  }

  const benefits = [
    { icon: <Star className="w-5 h-5" />, text: "Authentic Rituals", color: "text-yellow-400" },
    { icon: <Phone className="w-5 h-5" />, text: "24/7 Support", color: "text-green-400" },
    { icon: <Calendar className="w-5 h-5" />, text: "Easy Booking", color: "text-blue-400" },
    { icon: <Gift className="w-5 h-5" />, text: "Special Offers", color: "text-pink-400" },
  ]

  return (
    <section className="relative  overflow-hidden">
      <div className="hero-slider">
        <Splide options={splideOptions}>
          {slides.map((slide) => (
            <SplideSlide key={slide.id}>
              <div className="relative ">
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${slide.backgroundImage})`,
                  }}
                >
                  {/* Overlay for better text readability */}
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 lg:py-24">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left Content */}
                    <div className="text-center lg:text-left space-y-6 lg:space-y-8">
                      {/* Badge */}
                      <Badge className="bg-white/90 text-orange-700 border-orange-200 px-4 py-2 text-sm font-medium">
                        {slide.badge}
                      </Badge>

                      {/* Main Heading */}
                      <div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
                          {slide.title}
                        </h1>
                        <h2 className="text-2xl lg:text-3xl font-semibold text-yellow-200 mb-6 drop-shadow-md">
                          {slide.subtitle}
                        </h2>
                      </div>

                      {/* Description */}
                      <p className="text-lg lg:text-xl text-white/90 leading-relaxed max-w-lg mx-auto lg:mx-0 drop-shadow-md">
                        {slide.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
                        {slide.features.map((feature, index) => (
                          <Badge
                            key={index}
                            className="bg-white/20 text-white border-white/30 px-3 py-1 backdrop-blur-sm"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>

                     

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
                        <Button
                          size="lg"
                          className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                        >
                          {slide.primaryCta}
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-full backdrop-blur-sm bg-white/10 transition-all duration-300"
                        >
                          {slide.secondaryCta}
                        </Button>
                      </div>

                      {/* Special Offer */}
                     
                    </div>

                    {/* Right Side - Empty space for background image visibility */}
                    <div className="hidden lg:block"></div>
                  </div>
                </div>
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>

     

      <style jsx global>{`
        .hero-slider .splide__pagination {
          bottom: 2rem;
          z-index: 20;
        }
        
        .hero-slider .splide__pagination__page {
          background: rgba(255, 255, 255, 0.4);
          width: 14px;
          height: 14px;
          margin: 0 8px;
          border: 2px solid rgba(255, 255, 255, 0.6);
        }
        
        .hero-slider .splide__pagination__page.is-active {
          background: white;
          border-color: white;
        }
        
        .hero-slider .splide__arrow {
          background: rgba(255, 255, 255, 0.9);
          border: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          width: 36px;
          height: 36px;
          opacity: 1;
          z-index: 20;
          backdrop-filter: blur(10px);
        }
        
        .hero-slider .splide__arrow:hover {
          {/* background: white;
          transform: scale(1.1); */}
        }
        
        .hero-slider .splide__arrow svg {
          fill: #ea580c;
          width: 24px;
          height: 24px;
        }
        
        .hero-slider .splide__arrow--prev {
          left: 2rem;
        }
        
        .hero-slider .splide__arrow--next {
          right: 2rem;
        }
        
        @media (max-width: 1024px) {
          .hero-slider .splide__arrow {
            width: 48px;
            height: 48px;
          }
          
          .hero-slider .splide__arrow--prev {
            left: 1rem;
          }
          
          .hero-slider .splide__arrow--next {
            right: 1rem;
          }
        }
        
        @media (max-width: 768px) {
          .hero-slider .splide__arrow {
            width: 44px;
            height: 44px;
          }
          
          .hero-slider .splide__arrow--prev {
            left: 0.5rem;
          }
          
          .hero-slider .splide__arrow--next {
            right: 0.5rem;
          }
          
          .hero-slider .splide__pagination {
            bottom: 1rem;
          }
        }
      `}</style>
    </section>
  )
}
