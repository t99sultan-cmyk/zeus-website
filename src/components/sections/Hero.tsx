"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import AICoreCanvas from "@/components/canvas/AICore";

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-70">
        <AICoreCanvas />
      </div>

      <div className="container mx-auto px-6 relative z-10 hero-content text-center md:text-left flex flex-col md:flex-row items-center">
        <div className="max-w-3xl md:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block px-4 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            Гарантия окупаемости 100%
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight"
          >
            Персональный <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-[#fff8d6] drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]">ИИ менеджер,</span> который увеличит ваши продажи.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl text-text-muted mb-10 max-w-2xl"
          >
            Автоматизируйте рутину, обрабатывайте лиды 24/7 и масштабируйте бизнес без раздувания штата. Интеграция в Telegram, WhatsApp и Instagram.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Button 
              className="px-8 py-6 text-lg font-bold shadow-[0_0_30px_rgba(212,175,55,0.3)] w-full sm:w-auto"
              onClick={() => window.location.href = "/demo"}
            >
              Протестировать ботов
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest text-text-muted mb-2">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
