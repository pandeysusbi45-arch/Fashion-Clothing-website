import Image from "next/image"
import { Instagram } from "lucide-react"

const images = [
  { src: "/images/dress-1.jpg", alt: "Fashion post 1" },
  { src: "/images/top-1.jpg", alt: "Fashion post 2" },
  { src: "/images/collection-1.jpg", alt: "Fashion post 3" },
  { src: "/images/outfit-1.jpg", alt: "Fashion post 4" },
  { src: "/images/summer-dress.jpg", alt: "Fashion post 5" },
  { src: "/images/hero-fashion.jpg", alt: "Fashion post 6" },
]

export function InstagramFeed() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
            Seeing is believing
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-foreground mb-4">
            Follow Our Journey
          </h2>
          <p className="text-muted-foreground">
            Follow us on Instagram to stay up to date on promotions and limited edition releases.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-sm text-foreground hover:text-accent transition-colors"
          >
            <Instagram className="h-4 w-4" />
            @elise_fashion
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {images.map((image, index) => (
            <a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center">
                <Instagram className="h-6 w-6 text-card opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
