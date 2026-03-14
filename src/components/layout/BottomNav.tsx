"use client";

import { motion } from "framer-motion";
import { Home, Briefcase, Tag, MessageSquare } from "lucide-react";

export default function BottomNav() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="md:hidden fixed bottom-0 left-0 w-full z-50 glassmorphism border-t border-surface/50 pb-safe"
    >
      <div className="flex justify-around items-center px-2 py-3">
        <button onClick={() => scrollTo("hero")} className="flex flex-col items-center p-2 text-text-muted hover:text-gold transition-colors w-16">
          <Home size={22} className="mb-1" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Главная</span>
        </button>

        <button onClick={() => scrollTo("tariffs")} className="flex flex-col items-center p-2 text-text-muted hover:text-gold transition-colors w-16">
          <Tag size={22} className="mb-1" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Тарифы</span>
        </button>

        <button onClick={() => scrollTo("contact")} className="flex flex-col items-center p-2 text-gold transition-colors w-16 relative">
          <div className="absolute -top-4 w-12 h-12 bg-gold text-black rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <MessageSquare size={22} className="fill-current" />
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider mt-8">Связь</span>
        </button>
      </div>
    </motion.nav>
  );
}
