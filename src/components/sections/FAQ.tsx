"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Может ли бот ошибиться и дать неверную цену?",
    a: "Нет, бот строго опирается на загруженные в него скрипты, прайсы и правила. Если вопрос выходит за рамки регламента — он переведет диалог на живого менеджера."
  },
  {
    q: "Нужно ли мне уметь программировать для работы с вами?",
    a: "Абсолютно нет. Мы внедряем решения под ключ — от анализа вашей воронки продаж до интеграции бота в CRM и мессенджеры. Вы получаете готовый работающий инструмент."
  },
  {
    q: "Как быстро окупаются вложения в AI?",
    a: "В среднем наши боты окупаются за 1-2 месяца. Бот обрабатывает 100% лидов моментально, днем и ночью, не уходит на больничный и увеличивает конверсию за счет скорости."
  },
  {
    q: "С какими платформами вы интегрируетесь?",
    a: "Telegram, Instagram, WhatsApp, AmoCRM, Bitrix24, МойСклад, Yclients и любые другие платформы с открытым API."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"
        >
          Частые <span className="text-gold">Вопросы</span>
        </motion.h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border border-gray-200 shadow-sm rounded-2xl overflow-hidden bg-white"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-6 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-bold pr-8 text-black">{faq.q}</span>
                  <span className="text-gold text-2xl font-light transform transition-transform duration-300">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
