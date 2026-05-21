"use client"
import { motion } from "framer-motion"
import { Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      text: "The Continuous Band Sealer drastically improved our packaging speed. The build quality is exceptional and the machine requires very little maintenance.",
      author: "Rajesh Kumar",
      role: "Operations Manager, Foods Pvt Ltd"
    },
    {
      text: "Switching to their Vacuum Packaging Machines extended our product shelf life by weeks. Excellent engineering and robust performance.",
      author: "Priya Singh",
      role: "Director, Fresh Farms"
    },
    {
      text: "Highly reliable equipment and great after-sales support. We've been running the Automatic Pouch Sealer 24/7 without a single hiccup.",
      author: "Amit Patel",
      role: "Plant Head, Global Pack"
    }
  ]

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-black mb-6 tracking-tight">Trusted by Industry Leaders</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#f5f5f7] p-10 rounded-3xl"
            >
              <div className="flex gap-1 mb-6 text-black">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">&quot;{testimonial.text}&quot;</p>
              <div>
                <p className="font-heading font-semibold text-black">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
