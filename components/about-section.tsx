"use client"

import { Card } from "@/components/ui/card"
import { Code2, Zap, Shield, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Maintainable, scalable, and well-documented code that stands the test of time.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized for speed and efficiency with cutting-edge technologies.",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Built with security best practices and industry standards in mind.",
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    description: "Architected to grow with your business needs and user base.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Building Tomorrow's Digital Experiences</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Summify is more than just a development agency. We're a team of passionate developers, designers, and
            innovators committed to crafting exceptional web solutions that drive real business results. Our
            developer-first mindset ensures every project is built with precision, scalability, and user experience at
            its core.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <highlight.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
