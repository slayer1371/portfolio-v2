"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function About() {
  return (
    <section className="py-24 px-4 md:px-6 container mx-auto bg-neo-black/50" id="about">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-banana">Me</span>
          </h2>
          <div className="space-y-4 text-muted-foreground text-lg">
            <p>
              I am a Master's Candidate in Computer Science & Engineering at the <span className="text-white font-medium">University of Notre Dame</span> (Class of 2026, 4.0 GPA), and hold a B.Tech in CS from <span className="text-white font-medium">VIT</span> (3.88 GPA).
            </p>
            <p>
              I specialize in building scalable, high-performance applications at the intersection of <span className="text-banana">Full Stack Engineering</span> and <span className="text-veo-blue">Generative AI</span>. My passion lies in creating robust architectures for AI-driven solutions that solve real-world problems.
            </p>
            <p>
              With experience at <span className="text-white font-medium">RecruitMate</span> and as a Graduate Teaching Assistant, I have honed my skills in Next.js, Cloud Computing (AWS, Kubernetes), and modern AI integrations like Gemini and Vercel AI SDK.
            </p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-sm mx-auto w-full"
        >
          <div className="aspect-square rounded-2xl overflow-hidden border-2 border-white/10 relative group">
            <div className="absolute inset-0 bg-banana/20 mix-blend-overlay group-hover:bg-banana/0 transition-colors duration-500" />
            {/* Placeholder for profile image - using CSS pattern for now */}
            <Image 
              src="/mrinal.png" 
              alt="Mrinal Sharma" 
              fill 
              className="object-cover"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-banana/20 rounded-full blur-2xl" />
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-veo-blue/20 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  )
}
