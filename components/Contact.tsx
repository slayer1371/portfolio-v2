"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Mail, Linkedin, Github } from "lucide-react"

export function Contact() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center py-24 px-4 bg-neo-black text-center" id="contact">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl"
      >
        <p className="text-banana text-xl tracking-widest uppercase font-bold mb-4">What's Next?</p>
        <h2 className="text-[12vw] leading-[0.8] font-black uppercase text-white mb-12 mix-blend-difference hover:text-outline-banana transition-all duration-500">
          Let's Talk
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Button asChild variant="neo-banana" size="xl" className="h-20 px-12 text-xl rounded-full magnetic group-hover:scale-110 transition-transform">
                <a href="mailto:mrinalworkus@gmail.com" className="group">
                    <Mail className="mr-3 h-6 w-6" /> mrinalworkus@gmail.com
                </a>
            </Button>
            <div className="flex gap-4">
                 <Button asChild variant="outline" size="icon" className="h-20 w-20 rounded-full border-white/20 hover:bg-white hover:text-black transition-colors magnetic">
                     <a href="https://linkedin.com/in/mrinal-sharma-nd" target="_blank">
                        <Linkedin className="h-8 w-8" />
                     </a>
                 </Button>
                 <Button asChild variant="outline" size="icon" className="h-20 w-20 rounded-full border-white/20 hover:bg-white hover:text-black transition-colors magnetic">
                     <a href="https://github.com/slayer1371" target="_blank">
                        <Github className="h-8 w-8" />
                     </a>
                 </Button>
            </div>
        </div>
      </motion.div>
      
       <div className="mt-32 text-white/20 text-sm font-mono uppercase tracking-widest">
            © {new Date().getFullYear()} Mrinal Sharma • Neo Banana V2
       </div>
    </section>
  )
}
