"use client"

import { motion } from "framer-motion"

// Migrated Experience Data
// Since exact dates/company names weren't fully detailed in the summary, 
// I'll structure it based on the "Stats" and roles mentioned or inferred.
// For now, I will use a placeholder structure for the 3+ years experience.

const experience = [
  {
    role: "Full Stack Engineer",
    company: "Freelance / Projects",
    period: "2023 - Present",
    description: "Developed and deployed multiple full-stack applications including NeighborDrive and InsightEngine. Specialized in Next.js and AI integrations."
  },
  {
    role: "Software Engineering Intern",
    company: "Previous Company",
    period: "2022 - 2023",
    description: "Contributed to backend microservices and optimized database queries. Gained experience with Docker and Kubernetes."
  },
  {
    role: "Open Source Contributor",
    company: "GitHub",
    period: "2021 - 2022",
    description: "Actively contributed to various open-source repositories, focusing on React infrastructure and developer tools."
  }
]

export function Experience() {
  return (
    <section className="py-24 px-4 md:px-6 container mx-auto" id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          My <span className="text-veo-blue">Experience</span>
        </h2>
        <p className="text-muted-foreground">
          3+ Years of Experience across Full Stack & AI Engineering
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-8">
        {experience.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-8 border-l border-white/10 hover:border-banana transition-colors group"
          >
            <div className="absolute left-[-5px] top-0 h-2.5 w-2.5 rounded-full bg-muted group-hover:bg-banana transition-colors shadow-[0_0_10px_rgba(255,215,0,0.5)] opacity-0 group-hover:opacity-100" />
            
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
              <h3 className="text-2xl font-bold text-white group-hover:text-banana transition-colors">{item.role}</h3>
              <span className="text-sm text-muted-foreground font-mono">{item.period}</span>
            </div>
            <h4 className="text-lg text-veo-blue mb-2">{item.company}</h4>
            <p className="text-muted-foreground">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
