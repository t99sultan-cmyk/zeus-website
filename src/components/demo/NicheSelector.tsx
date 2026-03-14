import { motion } from "framer-motion";
import { Sparkles, Dumbbell, Target, Scissors, Home, Car, Stethoscope, ShoppingBag, LucideIcon } from "lucide-react";

export type Niche = "flowers" | "fitness" | "beauty" | "real-estate" | "auto" | "dentistry" | "ecommerce";

interface NicheItem {
  id: Niche;
  label: string;
  icon: LucideIcon;
}

const niches: NicheItem[] = [
  { id: "flowers", label: "Цветочный", icon: Sparkles },
  { id: "fitness", label: "Фитнес", icon: Dumbbell },
  { id: "beauty", label: "Салон", icon: Scissors },
  { id: "real-estate", label: "Недвижимость", icon: Home },
  { id: "auto", label: "Автосалон", icon: Car },
  { id: "dentistry", label: "Стоматология", icon: Stethoscope },
  { id: "ecommerce", label: "Магазин", icon: ShoppingBag },
];

interface NicheSelectorProps {
  selected: Niche;
  onSelect: (niche: Niche) => void;
}

export default function NicheSelector({ selected, onSelect }: NicheSelectorProps) {
  return (
    <div className="w-full mb-8">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-center text-text-main">
        Выберите нишу для теста ИИ-бота
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
        {niches.map((niche) => {
          const isSelected = selected === niche.id;
          const Icon = niche.icon;
          
          return (
            <motion.button
              key={niche.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                onSelect(niche.id);
                setTimeout(() => {
                  const element = document.getElementById('demo-chat-interface');
                  if (element) {
                    const y = element.getBoundingClientRect().top + window.scrollY - 100; // offset for sticky navs
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }
                }, 100);
              }}
              className={`
                flex items-center justify-center space-x-2 py-3 px-4 rounded-xl border transition-all duration-300
                ${isSelected 
                  ? "bg-gold/20 border-gold text-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
                  : "bg-surface border-surface-border text-text-muted hover:border-gold/50 hover:text-text-main"}
              `}
            >
              <Icon size={18} />
              <span className="font-medium text-sm md:text-base">{niche.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
