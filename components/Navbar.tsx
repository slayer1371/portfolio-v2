"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Home, User, Briefcase, Mail, Github, Linkedin, Disc } from "lucide-react"
import Link from "next/link"

const navItems = [
  { name: "Home", icon: Home, href: "#" },
  { name: "About", icon: User, href: "#about" },
  { name: "Projects", icon: Disc, href: "#projects" },
  { name: "Experience", icon: Briefcase, href: "#experience" },
  { name: "Contact", icon: Mail, href: "#contact" },
]

export function Navbar() {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        className="flex items-center gap-2 p-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
      >
        {navItems.map((item) => (
          <Button key={item.name} asChild variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10 hover:text-banana transition-all duration-300 relative group magnetic">
            <Link href={item.href}>
              <item.icon className="w-5 h-5" />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                {item.name}
              </span>
            </Link>
          </Button>
        ))}
        
        <div className="w-[1px] h-6 bg-white/10 mx-2" />

        <div className="flex gap-2">
           <Button asChild variant="ghost" size="icon" className="rounded-full w-10 h-10 hover:bg-white/10 hover:text-white transition-all">
             <Link href="https://github.com/slayer1371" target="_blank">
                <Github className="w-4 h-4" />
             </Link>
           </Button>
           <Button asChild variant="ghost" size="icon" className="rounded-full w-10 h-10 hover:bg-white/10 hover:text-white transition-all">
             <Link href="https://linkedin.com/in/mrinal-sharma-nd" target="_blank">
                <Linkedin className="w-4 h-4" />
             </Link>
           </Button>
        </div>
      </motion.div>
    </div>
  )
}
