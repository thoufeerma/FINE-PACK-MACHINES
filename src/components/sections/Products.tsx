"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const productData = [
  {
    id: "continuous-band-sealer",
    name: "Continuous Band Sealer",
    slug: "continuous-band-sealer",
    image: "/images/continuous-band-sealer.webp",
    description: "High-speed continuous sealing for a wide range of industrial packaging materials.",
  },
  {
    id: "vacuum-packaging-machine",
    name: "Vacuum Packaging Machine",
    slug: "vacuum-packaging-machine",
    image: "/images/vacuum-packaging-machine.webp",
    description: "Extend product shelf life with powerful, reliable vacuum sealing technology.",
  },
  {
    id: "pedal-sealing-machine",
    name: "Pedal Sealing Machine",
    slug: "pedal-sealing-machine",
    image: "/images/pedal-sealing-machine.webp",
    description: "Heavy-duty pedal-operated sealing for consistent and robust industrial seals.",
  },
  {
    id: "automatic-pouch-sealer",
    name: "Automatic Pouch Sealer",
    slug: "automatic-pouch-sealer",
    image: "/images/automatic-pouch-sealer.webp",
    description: "Fully automated pouch sealing designed for maximum output and minimal downtime.",
  }
]

export default function Products() {
  return (
    <section id="products" className="py-32 bg-[#f5f5f7]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">Our Machinery</h2>
          <p className="text-xl text-gray-500 text-balance">
            Engineered for performance, our packaging solutions deliver unmatched reliability for any production line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {productData.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="apple-card group overflow-hidden flex flex-col bg-white"
            >
              <div className="relative aspect-[4/3] w-full bg-white overflow-hidden p-8 flex items-center justify-center border-b border-gray-100">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-8 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col grow">
                <h3 className="text-2xl font-heading font-semibold text-black mb-3">{product.name}</h3>
                <p className="text-gray-500 mb-8 grow leading-relaxed">{product.description}</p>
                <div className="mt-auto">
                  <Button asChild variant="secondary" className="w-full rounded-full">
                    <Link href={`/products/${product.slug}`}>View Details</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
