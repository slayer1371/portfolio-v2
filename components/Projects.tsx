"use client"

import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

const projects = [
  {
    title: "RecruitMate",
    category: "Professional • EdTech",
    description: [
      "Startup platform for student-athlete recruitment facilitating video portfolios.",
      "Improved TTI by 380ms (2.1s → 1.72s) via Next.js Server Components.",
      "Optimized LCP by 28% reducing bundle size significantly.",
      "Designed scalable Prisma schema for 40+ universities."
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "Tailwind"],
    link: "https://recruitmate-v3.vercel.app/",
    color: "bg-white border-white",
    text: "text-black",
    image: "/projects/recruitmate.png"
  },
  {
    title: "NeighborDrive",
    category: "Full Stack • Fintech • AI",
    description: [
      "AI-Powered Car Rental Platform for peer-to-peer sharing.",
      "Reduced image load latency by 60% via AWS S3 + CloudFront CDN.",
      "Built automated damage detection using Google Gemini Multimodal Vision.",
      "Secured payments via Stripe Connect + NextAuth.js."
    ],
    tags: ["Next.js", "AWS S3", "CloudFront", "GeminiAI", "Stripe"],
    link: "https://neighbor-drive.vercel.app/",
    color: "bg-zinc-900 border-zinc-800",
    text: "text-white",
    image: "/projects/neighbordrive.png"
  },
  {
    title: "ReBookd",
    category: "Marketplace • Real-time",
    description: [
      "Last-Minute Cancellation Marketplace recapturing lost revenue.",
      "Architected geospatial engine filtering 1,000+ businesses in <100ms.",
      "Implemented dynamic pricing and auto-expiration via AWS Lambda."
    ],
    tags: ["Next.js", "Prisma", "AWS Lambda", "Stripe Connect"],
    link: "https://re-bookd.vercel.app/",
    color: "bg-banana border-banana",
    text: "text-black",
    image: "/projects/rebookd.png"
  },
  {
    title: "InsightEngine",
    category: "GenAI • Business Intelligence",
    description: [
      "GenAI Business Intelligence Tool converting natural language to SQL.",
      "Achieved 90%+ SQL generation accuracy via Vercel AI SDK + Gemini.",
      "Maintained sub-100ms query latency across complex joins using Prisma."
    ],
    tags: ["Next.js", "Vercel AI SDK", "GeminiAI", "Prisma", "Recharts"],
    link: "https://insight-engine-eight.vercel.app/how-it-works",
    color: "bg-veo-blue border-veo-blue",
    text: "text-black",
    image: "/projects/insightengine.png"
  },
  {
    title: "DevFlow",
    category: "DevTools • Collaboration",
    description: [
      "Reduced database write load by 80% via Redis write-behind caching, persisting to PostgreSQL every 60s or on session end.",
      "Achieved <50ms end-to-end typing latency by building a custom WebSocket broadcast server, supporting 100+ concurrent rooms on a single node.",
      "Accelerated dev cycle by 30% through Turborepo monorepo with shared types between Next.js client and Express backend."
    ],
    tags: ["Next.js", "Node.js", "WebSockets", "Monaco Editor"],
    link: "https://devflow-umber.vercel.app/",
    color: "bg-white border-white",
    text: "text-black",
    image: "/projects/devflow.png"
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
          return <ProjectCard key={i} project={project} index={i} range={[i * 0.1, 1]} targetScale={1 - (projects.length - i) * 0.05} />
        })}
      </div>
    </section>
  )
}

interface Project {
  title: string
  category: string
  description: string[]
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
        className={`relative flex flex-col w-full md:w-[70vw] h-auto min-h-[60vh] rounded-3xl p-6 md:p-14 border ${project.color} origin-top transform-gpu shadow-2xl overflow-hidden`}
      >
        <div className="flex flex-row justify-between items-start items-center mb-8 md:mb-12 z-10 relative">
          <div>
            <span className={`text-xs md:text-md uppercase tracking-widest font-bold mb-2 block opacity-70 ${project.text}`}>{project.category}</span>
            <h3 className={`text-3xl md:text-6xl font-black uppercase ${project.text}`}>{project.title}</h3>
          </div>
          <Button asChild variant="outline" size="icon" className={`rounded-full w-12 h-12 md:w-16 md:h-16 ${project.text === 'text-white' ? 'border-white text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white'}`}>
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
              <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 z-10 relative h-full">
          <div className="space-y-4 md:space-y-6">
            <ul className={`list-disc pl-5 space-y-2 text-lg md:text-xl leading-relaxed opacity-90 ${project.text}`}>
              {project.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap content-start gap-2 md:gap-3">
              {project.tags.map((tag, i) => (
                <span key={i} className={`px-3 py-1 md:px-4 md:py-2 border rounded-full text-xs md:text-sm font-bold uppercase tracking-wide ${project.text === 'text-white' ? 'border-white/30 text-white' : 'border-black/20 text-black'}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="relative h-64 md:h-auto min-h-[300px] rounded-2xl overflow-hidden bg-black/5">
             {project.image ? (
               <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
             ) : (
               <div className="absolute inset-0 flex items-center justify-center text-sm font-mono opacity-50">
                 Image Placeholder
               </div>
             )}
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[80%] rounded-full bg-gradient-to-br from-white/10 to-transparent blur-3xl pointer-events-none mix-blend-overlay" />
        
      </motion.div>
    </div>
  )
}
