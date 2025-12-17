"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const techStacks = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "language" },
  { name: "Tailwind CSS", category: "styling" },
  { name: "FastAPI", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "Docker", category: "devops" },
  { name: "AWS", category: "cloud" },
  { name: "Azure", category: "cloud" },
  { name: "Git", category: "tools" },
  { name: "CI/CD", category: "devops" },
  { name: "Python", category: "language" },
  { name: "GraphQL", category: "backend" },
  { name: "Redis", category: "database" },
]

const categoryColors: Record<string, string> = {
  frontend: "bg-primary/10 text-primary hover:bg-primary/20",
  backend: "bg-secondary/10 text-secondary hover:bg-secondary/20",
  database: "bg-accent/10 text-accent hover:bg-accent/20",
  devops: "bg-chart-4/10 text-chart-4 hover:bg-chart-4/20",
  cloud: "bg-chart-5/10 text-chart-5 hover:bg-chart-5/20",
  language: "bg-chart-2/10 text-chart-2 hover:bg-chart-2/20",
  tools: "bg-chart-3/10 text-chart-3 hover:bg-chart-3/20",
  styling: "bg-primary/10 text-primary hover:bg-primary/20",
}

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Tech Stack & Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leveraging cutting-edge technologies to build robust, scalable, and performant applications.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 max-w-5xl mx-auto"
        >
          {techStacks.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
            >
              <Badge
                variant="secondary"
                className={`px-4 py-2 text-sm font-medium ${categoryColors[tech.category]} border-0 transition-colors cursor-default`}
              >
                {tech.name}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
