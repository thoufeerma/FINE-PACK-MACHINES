import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import WhatsAppButton from "@/components/shared/WhatsAppButton"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Products from "@/components/sections/Products"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import Industries from "@/components/sections/Industries"
import Timeline from "@/components/sections/Timeline"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import ContactCTA from "@/components/sections/ContactCTA"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Industries />
      <Timeline />
      <Testimonials />
      <FAQ />
      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
