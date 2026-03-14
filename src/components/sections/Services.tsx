"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "AI Telegram & WhatsApp Боты",
    desc: "Автоматизация общения: квалификация лидов, выдача материалов, ответы на частые вопросы 24/7. Интеграция с мессенджерами в один клик.",
    delay: 0.1,
  },
  {
    title: "Интеграция с CRM (Amo/B24)",
    desc: "Бот не просто общается, а сам заносит сделки, обновляет статусы и передает теплых клиентов менеджерам с историей переписки.",
    delay: 0.2,
  },
  {
    title: "Автоворонки Продаж",
    desc: "Разрабатываем глубокие алгоритмы удержания: от холодной подписки до выдачи трипвайера и закрытия на высокий чек.",
    delay: 0.3,
  },
  {
    title: "Кастомные Web & Apps",
    desc: "Полноценные приложения в Telegram (Mini Apps) или Web платформы под любые корпоративные задачи и системы учета.",
    delay: 0.4,
  },
  {
    title: "AI Видео и Аватары",
    desc: "Генерация персонализированных видео с AI дикторами для массовых рассылок, обучающих платформ и креативов.",
    delay: 0.5,
  },
  {
    title: "Машинное обучение на ваших базах",
    desc: "Загрузите ваши PDF, регламенты и каталоги. Бот будет продавать, опираясь исключительно на базу знаний вашего бренда.",
    delay: 0.6,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative bg-background border-t border-surface">
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"
        >
          Что мы создаем
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: service.delay }}
              className="bg-surface border border-surface-border p-8 rounded-3xl transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.1)] group"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-6 
                group-hover:bg-gold group-hover:text-black transition-colors duration-300">
                <span className="font-bold">0{idx + 1}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-text-muted leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
