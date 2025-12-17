"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import { motion } from "framer-motion"

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
    tech: ["Next.js", "PostgreSQL", "Stripe", "Tailwind"],
    image: "/modern-ecommerce-dashboard.png",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "SaaS Analytics Dashboard",
    description:
      "Real-time analytics platform with interactive charts, custom reports, and team collaboration features.",
    tech: ["React", "FastAPI", "MongoDB", "D3.js"],
    image: "/analytics-dashboard.png",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "AI Content Generator",
    description: "AI-powered content generation tool leveraging GPT models for marketing copy and creative writing.",
    tech: ["Next.js", "OpenAI", "Redis", "TypeScript"],
    image: "/ai-content-writing-tool.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Management App",
    description: "Collaborative project management tool with kanban boards, time tracking, and team communication.",
    tech: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    image: "/project-management-kanban-board.png",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Real Estate Portal",
    description: "Property listing platform with advanced search filters, virtual tours, and agent management system.",
    tech: ["Next.js", "Supabase", "Mapbox", "Tailwind"],
    image: "/real-estate-property-listing.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "DevOps Automation Suite",
    description: "CI/CD pipeline automation with monitoring, deployment tracking, and infrastructure management.",
    tech: ["Python", "Docker", "AWS", "Jenkins"],
    image: "/devops-automation-dashboard.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of our recent work across various industries and technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center gap-2 pb-4">
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Live
                      </a>
                    </Button>
                    <Button size="sm" variant="secondary" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
