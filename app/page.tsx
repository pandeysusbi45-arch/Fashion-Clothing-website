import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { Featured } from "@/components/featured"
import { Products } from "@/components/products"
import { Testimonials } from "@/components/testimonials"
import { InstagramFeed } from "@/components/instagram"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <Featured />
      <Products />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
      <Footer />
    </main>
  )
}
