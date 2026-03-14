"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { MessageSquare, Sparkles, Zap } from "lucide-react";

export default function Cases() {
  return (
    <section id="cases" className="relative py-32 bg-background overflow-hidden border-t border-surface/50">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-semibold mb-8">
              <Sparkles size={16} />
              <span>Попробуйте прямо сейчас</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-text-main">
              Оцените интеллект <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-[#fff8d6]">ZEUS AI</span> в деле
            </h2>
            
            <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto">
              Мы подготовили 7 демонстрационных ботов для разных ниш бизнеса. Выберите свою нишу и пообщайтесь с нашим умным ассистентом в реальном времени.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  className="px-8 py-6 text-lg font-bold shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center space-x-3 w-full sm:w-auto"
                  onClick={() => window.location.href = "/demo"}
                >
                  <MessageSquare size={20} />
                  <span>Протестировать ботов</span>
                </Button>
              </motion.div>
              
              <div className="flex items-center space-x-2 text-text-muted text-sm">
                <Zap size={16} className="text-gold" />
                <span>Мгновенный ответ 24/7</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
