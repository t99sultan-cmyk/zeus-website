"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import NicheSelector, { Niche } from "@/components/demo/NicheSelector";
import ChatInterface from "@/components/demo/ChatInterface";
import { Button } from "@/components/ui/Button";

export default function DemoPage() {
  const [selectedNiche, setSelectedNiche] = useState<Niche>("flowers");

  const scrollToContact = () => {
    window.location.href = "https://t.me/zeus_ai_bot"; // Assuming this is the main contact link
  };

  return (
    <main className="min-h-screen bg-background relative pt-24 pb-0 overflow-hidden flex flex-col">
      <Navbar />
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 z-10 flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12 mt-8"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-text-main">
            Испытайте мощь <span className="text-gold glow-text">ИИ</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted">
            Выберите свою нишу и пообщайтесь с нашим умным ассистентом.
            Он умеет продавать, консультировать и записывать клиентов, работая 24/7.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full mx-auto max-w-4xl flex flex-col mb-24"
        >
          <NicheSelector selected={selectedNiche} onSelect={setSelectedNiche} />
          <ChatInterface niche={selectedNiche} />
          
          <div className="mt-12 text-center pt-8">
            <h3 className="text-2xl font-bold mb-4">Понравилось, как работает бот?</h3>
            <p className="text-text-muted mb-6">
              Мы внедрим такого же ИИ-сотрудника в вашем Telegram, WhatsApp, Instagram или на сайте за 7 дней.
            </p>
            <Button onClick={scrollToContact} className="px-8 py-6 text-lg font-bold shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              Оставить заявку
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
