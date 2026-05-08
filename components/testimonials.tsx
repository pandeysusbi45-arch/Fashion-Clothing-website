"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    quote:
      "The quality and craftsmanship of every piece I've purchased has exceeded my expectations. ÉLISE has become my go-to for timeless, elegant pieces.",
    author: "Sarah M.",
    location: "New York",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "Finally, a brand that understands modern femininity. The fits are perfect, and I always receive compliments when wearing their designs.",
    author: "Emma L.",
    location: "Los Angeles",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "I appreciate the attention to sustainable practices without compromising on style. Each piece feels special and thoughtfully made.",
    author: "Jessica K.",
    location: "Chicago",
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const testimonial = testimonials[currentIndex]

  return (
    <section className="py-24 bg-secondary">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
          Recognition
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-foreground mb-12">
          What Our Customers Say
        </h2>

        <div className="relative">
          {/* Rating */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-accent fill-accent" />
            ))}
          </div>

          {/* Quote */}
          <blockquote className="font-serif text-2xl sm:text-3xl text-foreground leading-relaxed mb-8">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          {/* Author */}
          <div>
            <p className="font-medium text-foreground">{testimonial.author}</p>
            <p className="text-sm text-muted-foreground">{testimonial.location}</p>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="p-2 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-accent" : "bg-border"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
