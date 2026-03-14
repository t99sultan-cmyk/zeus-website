"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export default function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 glassmorphism border-b border-surface/50"
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-widest uppercase cursor-pointer text-text-main" onClick={() => scrollTo("hero")}>
          ZEUS.AI
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <button onClick={() => window.location.href = "/#services"} className="text-text-muted hover:text-gold transition-colors">
            Услуги
          </button>
          <button onClick={() => window.location.href = "/#tariffs"} className="text-text-muted hover:text-gold transition-colors">
            Тарифы
          </button>
        </nav>

        <Button variant="outline" className="hidden md:block py-2 border-gold/50 hover:bg-gold/10 text-gold" onClick={() => window.location.href = "/demo"}>
          Протестировать ботов
        </Button>
      </div>
    </motion.header>
  );
}
