"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart Inc",
    image: "/professional-woman-portrait.png",
    quote:
      "Summify transformed our vision into a reality. Their technical expertise and attention to detail exceeded our expectations. Highly recommended!",
  },
  {
    name: "Michael Chen",
    role: "CTO",
    company: "DataFlow Solutions",
    image: "/professional-man-portrait.png",
    quote:
      "Working with Summify was a game-changer. They delivered a scalable, performant solution that handles our growing user base effortlessly.",
  },
  {
    name: "Emily Rodriguez",
    role: "Product Manager",
    company: "CloudVentures",
    image: "/professional-woman-portrait-2.png",
    quote:
      "The team's professionalism and deep technical knowledge made our project a success. They're true partners in innovation.",
  },
  {
    name: "David Park",
    role: "Founder",
    company: "InnovateLabs",
    image: "/professional-man-portrait-2.png",
    quote:
      "Summify's ability to translate complex requirements into elegant solutions is remarkable. They're our go-to development partner.",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full hover:shadow-lg transition-all duration-300 relative">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-14 h-14 border-2 border-primary/20">
                    <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed italic">"{testimonial.quote}"</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
