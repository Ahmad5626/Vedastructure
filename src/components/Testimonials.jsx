"use client"

import { Splide, SplideSlide } from "@splidejs/react-splide"
import "@splidejs/react-splide/css"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Vikki Starr",
      avatar: "/assets/img/avatar.png",
      rating: 4,
      date: "January 15, 2023",
      review:
        "Absolutely love TopShelfBC, affordable on any budget and such fast delivery, straight to my door! I recommend them to all my friends and family for their 420 needs.",
    },
    {
      id: 2,
      name: "Terry Buskey",
      avatar: "/assets/img/avatar.png",
      rating: 5,
      date: "January 8, 2023",
      review: "Best damn place to buy your cannabis at great prices.",
    },
    {
      id: 3,
      name: "Sarah Johnson",
      avatar: "/assets/img/avatar.png",
      rating: 5,
      date: "December 28, 2022",
      review: "Outstanding quality and customer service. Fast shipping and great products every time!",
    },
    {
      id: 4,
      name: "Mike Chen",
      avatar: "/assets/img/avatar.png",
      rating: 4,
      date: "December 20, 2022",
      review:
        "Reliable service with competitive prices. The variety of products is impressive and quality is consistent.",
    },
    {
      id: 5,
      name: "Lisa Rodriguez",
      avatar: "/assets/img/avatar.png",
      rating: 5,
      date: "December 15, 2022",
      review:
        "Excellent experience from start to finish. Professional packaging and discreet delivery. Highly recommended!",
    },
    {
      id: 6,
      name: "David Thompson",
      avatar: "/assets/img/avatar.png",
      rating: 4,
      date: "December 10, 2022",
      review: "Great selection and fair pricing. Customer support is responsive and helpful when needed.",
    },
  ]

  const splideOptions = {
    type: "loop",
    perPage: 2,
    perMove: 1,
    gap: "1.5rem",
    pagination: false,
    arrows: true,
    autoplay: true,
    interval: 5000,
    pauseOnHover: true,
    breakpoints: {
      768: {
        perPage: 1,
      },
    },
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${index < rating ? "fill-green-600 text-green-600" : "fill-gray-200 text-gray-200"}`}
      />
    ))
  }

  const TestimonialCard = ({ testimonial }) => (
    <Card className="bg-white border border-gray-200 h-full">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={testimonial.avatar || "/placeholder.svg"}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">{testimonial.name}</h4>
            <div className="flex items-center gap-1 mb-2">{renderStars(testimonial.rating)}</div>
          </div>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">{testimonial.review}</p>

        <p className="text-gray-400 text-xs">{testimonial.date}</p>
      </CardContent>
    </Card>
  )

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">CUSTOMER TESTIMONIALS</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Side - Google Reviews Card */}
          <div className="lg:col-span-1">
            <Card className="bg-primary text-white h-full">
              <CardContent className="p-8 ">
                <h3 className="text-3xl font-bold mb-6 leading-tight">
                  VOTED BEST
                  <br />
                  ONLINE
                  <br />
                  DISPENSARY IN
                  <br />
                  CANADA
                </h3>

                {/* <div className="mb-6">
                  <div className="text-2xl font-bold mb-2">Google</div>
                </div> */}

                
                  {/* <div className="text-sm font-semibold mb-2">EXCELLENCE</div>
                  <div className="flex justify-center gap-1 mb-2 text-green-600">{renderStars(5)}</div>
                  <div className="text-sm">
                    on <span className="font-bold">135</span> Reviews
                  </div> */}
               
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Testimonials Slider */}
          <div className="lg:col-span-2">
            <div className="testimonials-slider">
              <Splide options={splideOptions}>
                {testimonials.map((testimonial) => (
                  <SplideSlide key={testimonial.id}>
                    <TestimonialCard testimonial={testimonial} />
                  </SplideSlide>
                ))}
              </Splide>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .testimonials-slider .splide__arrow {
          background: white;
          border: 1px solid #e5e7eb;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          width: 40px;
          height: 40px;
          opacity: 1;
        }
        
        .testimonials-slider .splide__arrow:hover {
          background: #f9fafb;
        }
        
        .testimonials-slider .splide__arrow svg {
          fill: #374151;
        }
        
        .testimonials-slider .splide__arrow--prev {
          left: -20px;
        }
        
        .testimonials-slider .splide__arrow--next {
          right: -20px;
        }
        
        .testimonials-slider .splide__arrow:disabled {
          opacity: 0.3;
        }
        
        .testimonials-slider .splide__track {
          padding: 0 30px;
        }
        
        @media (max-width: 1024px) {
          .testimonials-slider .splide__arrow--prev {
            left: -10px;
          }
          
          .testimonials-slider .splide__arrow--next {
            right: -10px;
          }
          
          .testimonials-slider .splide__track {
            padding: 0 20px;
          }
        }
        
        @media (max-width: 768px) {
          .testimonials-slider .splide__arrow {
            width: 35px;
            height: 35px;
          }
          
          .testimonials-slider .splide__track {
            padding: 0 15px;
          }
        }
      `}</style>
    </section>
  )
}
