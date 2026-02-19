"use client"

import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { useRef } from "react"

import { VeoBackground } from "@/components/VeoBackground"
import router from "next/router"
import Link from "next/link"

export function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-between overflow-hidden bg-neo-black text-white pt-24 pb-12">
      
      {/* Veo-Inspired Generative Background */}
      <div className="absolute inset-0 z-0">
          <VeoBackground />
      </div>

      {/* Kinetic Typography Marquee */}
      <div className="flex-1 flex flex-col justify-center w-full relative z-10 mix-blend-difference">
        <div className="overflow-hidden whitespace-nowrap opacity-90">
          <motion.h1 
            initial={{ x: "-50%" }}
            animate={{ x: "0%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            className="text-[15vw] leading-[0.8] font-black tracking-tighter uppercase text-banana"
          >
            Mrinal Sharma • Mrinal Sharma •
          </motion.h1>
        </div>
        <div className="overflow-hidden whitespace-nowrap opacity-90">
          <motion.h1 
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="text-[15vw] leading-[0.8] font-black tracking-tighter uppercase text-white"
          >
            Full Stack Engineer • Full Stack Engineer •
          </motion.h1>
        </div>
      </div>

      {/* Intro Text & CTA */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 flex flex-col items-center gap-6 max-w-2xl px-6 text-center"
      >
        <p className="text-xl md:text-2xl font-light text-muted-foreground">
          I build <span className="text-banana font-bold">interactive experiences</span> that blend code, design, and artificial intelligence.
        </p>
        
        <Button
          variant="neo-banana" size="xl" className="group rounded-full magnetic">
          <Link href="#projects">Explore Work</Link>
        </Button>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-10 md:left-auto md:right-10 flex items-center gap-4 mix-blend-difference"
      >
        <span className="text-sm uppercase tracking-widest font-bold">Scroll</span>
        <ArrowDown className="h-5 w-5 text-banana" />
      </motion.div>
    </section>
  )
}
