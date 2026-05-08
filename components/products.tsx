"use client"

import Image from "next/image"
import { Heart, ShoppingBag } from "lucide-react"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Silk Midi Dress",
    price: 248,
    image: "/images/dress-1.jpg",
    category: "Dresses",
    isNew: true,
  },
  {
    id: 2,
    name: "Linen Cropped Blouse",
    price: 128,
    image: "/images/top-1.jpg",
    category: "Tops",
    isNew: false,
  },
  {
    id: 3,
    name: "Pleated Midi Skirt",
    price: 168,
    image: "/images/skirt-1.jpg",
    category: "Skirts",
    isNew: true,
  },
  {
    id: 4,
    name: "Tailored Blazer",
    price: 298,
    image: "/images/jacket-1.jpg",
    category: "Outerwear",
    isNew: false,
  },
  {
    id: 5,
    name: "Lavender Maxi Dress",
    price: 278,
    image: "/images/collection-1.jpg",
    category: "Dresses",
    isNew: true,
  },
  {
    id: 6,
    name: "Silk Camisole Set",
    price: 198,
    image: "/images/outfit-1.jpg",
    category: "Sets",
    isNew: false,
  },
  {
    id: 7,
    name: "Summer Sundress",
    price: 188,
    image: "/images/summer-dress.jpg",
    category: "Dresses",
    isNew: true,
  },
  {
    id: 8,
    name: "Floral Day Dress",
    price: 218,
    image: "/images/hero-fashion.jpg",
    category: "Dresses",
    isNew: false,
  },
]

export function Products() {
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section id="new-arrivals" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
            Just In
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground">
            New Arrivals
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.isNew && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-accent text-accent-foreground text-xs uppercase tracking-wider">
                    New
                  </span>
                )}
                {/* Quick actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 transform translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-2 bg-card rounded-full shadow-md transition-colors ${
                      wishlist.includes(product.id)
                        ? "text-accent"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={wishlist.includes(product.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>
                {/* Add to bag button */}
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <button className="w-full py-3 bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </button>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {product.category}
                </p>
                <h3 className="font-medium text-foreground mb-1">
                  {product.name}
                </h3>
                <p className="text-muted-foreground">${product.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-foreground border-b-2 border-accent pb-1 hover:border-foreground transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}
