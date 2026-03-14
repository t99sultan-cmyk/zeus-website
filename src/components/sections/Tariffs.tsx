"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Тест",
    price: "1 000 ₸",
    period: "/ 3 дня",
    features: [
      "Тестовый запуск ИИ",
      "Сборка базового бота",
      "Пример автоматизации",
    ],
    highlight: false,
    btnText: "Начать тест",
    btnVariant: "outline" as const,
  },
  {
    name: "Старт",
    price: "30 000 ₸",
    period: "/ 2 недели",
    features: [
      "Разработка и запуск",
      "Интеграция WhatsApp/Insta",
      "Базовый алгоритм продаж",
      "Техническая поддержка",
    ],
    highlight: false,
    btnText: "Выбрать старт",
    btnVariant: "outline" as const,
  },
  {
    name: "Оптимальный",
    price: "50 000 ₸",
    period: "/ месяц",
    features: [
      "Экономит ваше время",
      "Глубокая аналитика лидов",
      "Месяц доработки воронки",
      "Интеграция с CRM",
    ],
    highlight: true,
    recommendBadge: "Рекомендуемый",
    btnText: "Выбрать тариф",
    btnVariant: "primary" as const,
  },
  {
    name: "VIP",
    price: "130 000 ₸",
    period: "/ 3 месяца",
    features: [
      "Персональная команда",
      "Кастомные Web & Apps",
      "Усложненные AI-логики",
      "VIP приоритетная поддержка",
    ],
    highlight: false,
    btnText: "Выбрать VIP",
    btnVariant: "outline" as const,
  },
];

export default function Tariffs() {
  return (
    <section id="tariffs" className="py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"
        >
          Тарифы
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1400px] mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={cn(
                "relative flex flex-col p-8 rounded-3xl border transition-all duration-300",
                plan.highlight
                  ? "border-gold shadow-[0_0_40px_rgba(212,175,55,0.15)] md:-translate-y-4 md:scale-105 bg-white text-black"
                  : "border-surface-border bg-surface text-text-main"
              )}
            >
              {plan.recommendBadge && (
                <div className="absolute top-0 right-0 bg-gold text-black px-4 py-1 text-xs font-bold uppercase rounded-bl-xl rounded-tr-3xl">
                  {plan.recommendBadge}
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-surface-border/20 pb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-extrabold text-gold tracking-tight">
                  {plan.price}
                  <span className={cn("text-base font-medium ml-1", plan.highlight ? "text-gray-500" : "text-text-muted")}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="flex-grow space-y-4 mb-8">
                {plan.features.map((feat, fidx) => (
                  <li key={fidx} className={cn("flex items-start", plan.highlight ? "text-gray-700" : "text-text-muted")}>
                    <span className="text-gold mr-3 mt-1">—</span>
                    {feat}
                  </li>
                ))}
              </ul>

              <Button variant={plan.btnVariant} className="w-full">
                {plan.btnText}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
