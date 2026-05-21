import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import WhatsAppButton from "@/components/shared/WhatsAppButton"
import { products } from "@/data/products"
import { Button } from "@/components/ui/button"

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug)

  if (!product) {
    notFound()
  }

  const whatsappUrl = `https://wa.me/+91987456321?text=${encodeURIComponent(`Hello, I am enquiring about ${product.name} from FINE PACK MACHINES AND MATERIALS.`)}`

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <Link href="/#products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-12 transition-colors">
            <ArrowLeft size={16} /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Image Gallery */}
            <div className="bg-[#f5f5f7] rounded-3xl p-12 flex items-center justify-center aspect-square border border-[#d2d2d7]/30">
              <div className="relative w-full h-full">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain mix-blend-multiply"
                  priority
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              <h1 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">
                {product.name}
              </h1>
              <p className="text-xl text-gray-500 mb-10 leading-relaxed">
                {product.description}
              </p>

              <div className="mb-10">
                <h3 className="text-lg font-heading font-semibold text-black mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-600">
                      <CheckCircle2 size={20} className="text-black shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-12">
                <h3 className="text-lg font-heading font-semibold text-black mb-4">Technical Specifications</h3>
                <div className="bg-[#f5f5f7] rounded-2xl overflow-hidden border border-[#d2d2d7]/30">
                  {product.specifications.map((spec, idx) => (
                    <div key={idx} className={`flex justify-between p-4 text-sm ${idx !== product.specifications.length - 1 ? 'border-b border-[#d2d2d7]/30' : ''}`}>
                      <span className="font-medium text-gray-700">{spec.label}</span>
                      <span className="text-gray-500 text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <Button asChild size="lg" className="w-full sm:w-auto h-14 rounded-full px-8 text-base shadow-lg">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Enquire on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton productName={product.name} />
    </div>
  )
}
