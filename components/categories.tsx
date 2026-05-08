"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Dresses",
    description: "Elegant silhouettes for every occasion",
    image: "/images/dress-1.jpg",
    count: 24,
  },
  {
    name: "Tops",
    description: "Effortless style, everyday comfort",
    image: "/images/top-1.jpg",
    count: 18,
  },
  {
    name: "Skirts",
    description: "Flow and movement redefined",
    image: "/images/skirt-1.jpg",
    count: 12,
  },
]

export function Categories() {
  return (
    <section id="shop" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
            Shop by Category
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
            Curated Collections
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              href="#"
              className="group relative overflow-hidden bg-card"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-card">
                <p className="text-xs uppercase tracking-widest text-card/70 mb-1">
                  {category.count} Products
                </p>
                <h3 className="font-serif text-2xl font-medium mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-card/80 mb-4">
                  {category.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span>Shop Now</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
