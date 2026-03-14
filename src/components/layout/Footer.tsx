"use client";

export default function Footer() {
  return (
    <footer className="bg-background text-text-muted border-t border-surface relative z-10 py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="text-2xl font-black tracking-widest uppercase text-text-main mb-4">Zeus.ai</div>
        <p className="mb-8">Премиальная разработка AI решений для бизнеса в Казахстане</p>
        <div className="flex justify-center space-x-6 mb-8 text-sm">
          <a href="#" className="hover:text-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-gold transition-colors">Telegram</a>
          <a href="#" className="hover:text-gold transition-colors">WhatsApp</a>
        </div>
        <div className="text-xs text-text-muted/50 border-t border-surface pt-8">
          &copy; 2026 Zeus AI Agency. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
