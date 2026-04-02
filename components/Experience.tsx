"use client"

import { motion } from "framer-motion"

// Migrated Experience Data
// Since exact dates/company names weren't fully detailed in the summary, 
// I'll structure it based on the "Stats" and roles mentioned or inferred.
// For now, I will use a placeholder structure for the 3+ years experience.

const experience = [
  {
    role: "Full-Stack Engineer (Contract)",
    company: "AI-Powered Academic Assessment Platform",
    period: "Mar 2026 – Present",
    description: [
      "Engineered an automated grading pipeline using Google GenAI and Tesseract OCR, achieving high-precision extraction of handwritten student responses and checkmark detection while ignoring teacher annotations.",
      "Designed a relational schema in PostgreSQL/Prisma to support hierarchical curriculum standards and multi-part assessment questions (e.g., 1a, 1b), enabling granular mastery tracking across 10,000+ data points.",
      "Implemented Upstash Redis for API rate limiting and utilized Edge Middleware for secure, low-latency route protection and session management via NextAuth.js.",
      "Architected a CI/CD pipeline using GitHub Actions to enforce strict TypeScript adherence and zero-lint-error deployments to Vercel, integrated with AWS S3 for scalable PDF storage."
    ]
  },
  {
    role: "Software Engineering Intern",
    company: "RecruitMate",
    period: "Aug 2024 - May 2025",
    description: [
      "Improved Time to Interactive by 380ms (2.1s → 1.72s) via Next.js Server Components.",
      "Designed Prisma schema for 40+ universities maintaining sub-50ms queries.",
      "Optimized LCP reducing bundle size by 28%."
    ]
  },
  {
    role: "Graduate Teaching Assistant",
    company: "University of Notre Dame",
    period: "Aug 2024 - Dec 2025",
    description: [
      "Directed weekly technical labs for 50+ students in Data Structures & Algorithms.",
      "Conducted code reviews for C++ and Java implementations of Hash Maps, Trees, and Graphs."
    ]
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
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground group-hover:text-white/90 transition-colors">
              {item.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
