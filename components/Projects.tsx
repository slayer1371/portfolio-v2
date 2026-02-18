"use client"

import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

const projects = [
  {
    title: "NeighborDrive",
    category: "Full Stack • Fintech",
    description: "NeighborDrive is a modern car-sharing platform featuring secure Stripe payments and AI-powered damage dispute resolution using Google Gemini.",
    tags: ["Next.js", "Stripe", "AWS S3", "Gemini AI"],
    link: "#",
    color: "bg-zinc-900 border-zinc-800",
    text: "text-white",
    image: "/projects/placeholder.png"
  },
  {
    title: "InsightEngine",
    category: "AI Analytics • Dashboard",
    description: "An AI-powered analytics dashboard that transforms raw CSV data into actionable insights via natural language-to-SQL conversion.",
    tags: ["Next.js", "Gemini API", "Tailwind"],
    link: "#",
    color: "bg-banana border-banana",
    text: "text-black",
    image: "/projects/placeholder.png"
  },
  {
    title: "DevFlow",
    category: "DevTools • Real-time",
    description: "Real-time collaborative code editor using Operational Transformation for document consistency, similar to Google Docs for code.",
    tags: ["Next.js", "Monaco", "WebSockets"],
    link: "#",
    color: "bg-veo-blue border-veo-blue",
    text: "text-black",
    image: "/projects/placeholder.png"
  },
  {
    title: "RecruitMate",
    category: "Startup • Platform",
    description: "Startup platform for student-athlete recruitment featuring video portfolios and automated outreach tools.",
    tags: ["React", "Node.js", "Tailwind"],
    link: "#",
    color: "bg-white border-white",
    text: "text-black",
    image: "/projects/placeholder.png"
  }
]

export function Projects() {
  const containerRef = useRef(null)

  return (
    <section ref={containerRef} className="relative py-32 px-4 md:px-6 bg-neo-black" id="projects">
      <div className="max-w-[80vw] mx-auto mb-24">
        <h2 className="text-[10vw] leading-[0.8] font-black uppercase text-white mb-8">
          Selected <span className="text-banana">Works</span>
        </h2>
        <div className="h-1 w-full bg-white/10" />
      </div>

      <div className="flex flex-col gap-32 pb-32">
        {projects.map((project, i) => {
          return <ProjectCard key={i} project={project} index={i} range={[i * 0.25, 1]} targetScale={1 - (projects.length - i) * 0.05} />
        })}
      </div>
    </section>
  )
}

interface Project {
  title: string
  category: string
  description: string
  tags: string[]
  link: string
  color: string
  text: string
  image: string
}

interface ProjectCardProps {
  project: Project
  index: number
  range: [number, number]
  targetScale: any // Using specific motion value type is complex, keeping simple for now or using generic MotionValue
}

import { MotionValue } from "framer-motion"

function ProjectCard({ project, index, range, targetScale }: { project: Project, index: number, range: [number, number], targetScale: number }) {
  const container = useRef(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1])
  const scale = useTransform(scrollYProgress, range, [1, targetScale])

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }} 
        className={`relative flex flex-col w-full md:w-[70vw] h-[70vh] md:h-[60vh] rounded-3xl p-6 md:p-14 border ${project.color} origin-top transform-gpu shadow-2xl overflow-hidden`}
      >
        <div className="flex flex-row justify-between items-start items-center mb-8 md:mb-12 z-10 relative">
          <div>
            <span className={`text-xs md:text-md uppercase tracking-widest font-bold mb-2 block opacity-70 ${project.text}`}>{project.category}</span>
            <h3 className={`text-3xl md:text-6xl font-black uppercase ${project.text}`}>{project.title}</h3>
          </div>
          <Button asChild variant="outline" size="icon" className={`rounded-full w-12 h-12 md:w-16 md:h-16 ${project.text === 'text-white' ? 'border-white text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white'}`}>
            <Link href={project.link}>
              <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 z-10 relative h-full">
          <div className="space-y-4 md:space-y-6">
            <p className={`text-lg md:text-2xl leading-relaxed opacity-90 ${project.text}`}>
              {project.description}
            </p>
            <div className="flex flex-wrap content-start gap-2 md:gap-3">
              {project.tags.map((tag, i) => (
                <span key={i} className={`px-3 py-1 md:px-4 md:py-2 border rounded-full text-xs md:text-sm font-bold uppercase tracking-wide ${project.text === 'text-white' ? 'border-white/30 text-white' : 'border-black/20 text-black'}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="relative h-48 md:h-auto rounded-2xl overflow-hidden bg-black/10 mt-4 md:mt-0">
             <div className="absolute inset-0 flex items-center justify-center text-sm font-mono opacity-50">
               {project.image ? <img src={project.image} alt={project.title} className="w-full h-full object-cover" /> : "Image Placeholder"}
             </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[80%] rounded-full bg-gradient-to-br from-white/10 to-transparent blur-3xl pointer-events-none mix-blend-overlay" />
        
      </motion.div>
    </div>
  )
}
