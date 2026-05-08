import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Featured() {
  return (
    <section className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src="/images/collection-1.jpg"
                alt="Featured collection"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent -z-10 hidden lg:block" />
          </div>

          <div className="lg:pl-8">
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
              Featured
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-foreground leading-tight text-balance">
              The Essence of Feminine Grace
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Our signature collection celebrates the beauty of understated elegance. 
              Each piece is thoughtfully designed with premium fabrics and meticulous 
              attention to detail, creating timeless wardrobe staples that transcend seasons.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-border" />
                <p className="text-sm text-muted-foreground">Sustainable materials</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-border" />
                <p className="text-sm text-muted-foreground">Ethically crafted</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-border" />
                <p className="text-sm text-muted-foreground">Timeless design</p>
              </div>
            </div>
            <Button size="lg" className="mt-8 group">
              Discover the Collection
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
