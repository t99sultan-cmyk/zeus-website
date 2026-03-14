"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 p-8 md:p-16 rounded-[2rem] relative overflow-hidden">
          {/* Subtle light background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold text-sm font-bold mb-6">
              Финальный шаг
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-black">
              Готовы автоматизировать продажи?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Оставьте заявку сейчас, и мы подготовим бесплатный прототип AI-менеджера конкретно под вашу воронку и нишу.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.");
            }}
          >
            <div className="col-span-1 md:col-span-2">
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-black placeholder-gray-400 font-medium"
                required
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Номер телефона"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-black placeholder-gray-400 font-medium"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Ниша бизнеса"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all text-black placeholder-gray-400 font-medium"
                required
              />
            </div>
            <div className="col-span-1 md:col-span-2 text-center mt-6">
              <Button type="submit" className="w-full px-12 py-5 text-lg shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.4)] transition-all">
                Получить бесплатный прототип →
              </Button>
              <p className="text-xs text-gray-400 mt-4">Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.</p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
