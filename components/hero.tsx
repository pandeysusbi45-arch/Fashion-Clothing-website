import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-fashion.jpg"
          alt="Elegant fashion photography"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Spring/Summer 2026
          </p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-tight text-foreground text-balance">
            Timeless elegance meets modern style
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-md">
            Discover our curated collection of sophisticated pieces designed for the confident, contemporary woman.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" className="group">
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline">
              View Lookbook
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-border relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1/2 bg-foreground animate-pulse" />
        </div>
      </div>
    </section>
  )
}
