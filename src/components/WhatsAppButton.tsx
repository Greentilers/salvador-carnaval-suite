import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

// Sem label vira o botão redondo só com ícone (o flutuante).
const WhatsAppButton = ({ label, className }: { label?: string; className?: string }) => {
  const { t } = useLanguage();

  return (
    <a
      href={`https://wa.me/5511970125571?text=${encodeURIComponent(t.whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ? undefined : t.whatsapp.ariaLabel}
      className={cn(
        "inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] font-bold text-foreground transition-colors hover:bg-[#3DE07A]",
        className,
      )}
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden />
      {label}
    </a>
  );
};

export default WhatsAppButton;
