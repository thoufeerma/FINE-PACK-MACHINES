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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {productData.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="apple-card group flex flex-col bg-white overflow-hidden"
            >
              <div className="relative aspect-square w-full bg-[#f5f5f7] p-6 flex items-center justify-center border-b border-[#d2d2d7]/30">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-6 mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
              <div className="p-6 flex flex-col grow">
                <h3 className="text-lg font-heading font-semibold text-black mb-2 leading-tight">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-6 grow line-clamp-3 leading-relaxed">{product.description}</p>
                <div className="mt-auto">
                  <Button asChild variant="secondary" size="sm" className="w-full rounded-full bg-[#f5f5f7] hover:bg-gray-200">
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
