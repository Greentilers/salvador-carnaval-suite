import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { loadTrackers } from "@/lib/trackers";

const STORAGE_KEY = "salvador-carnaval-consent";

const ConsentBanner = () => {
  const { t } = useLanguage();
  const [accepted, setAccepted] = useState(() => localStorage.getItem(STORAGE_KEY) === "yes");

  useEffect(() => {
    if (accepted) loadTrackers();
  }, [accepted]);

  if (accepted) return null;

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "yes");
    setAccepted(true);
  };

  return (
    // sticky no fim do fluxo: acompanha a rolagem sem cobrir o último botão da página.
    <aside
      aria-label={t.consent.label}
      className="sticky bottom-0 z-50 border-t-4 border-accent bg-primary py-4 text-primary-foreground"
    >
      <div className="mx-auto flex max-w-6xl flex-col px-5 gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
        <p className="text-sm md:text-base">{t.consent.text}</p>
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
          <Button
            onClick={accept}
            className="rounded-full bg-accent px-6 font-bold text-accent-foreground hover:bg-accent/90"
          >
            {t.consent.accept}
          </Button>
          <Button asChild variant="link" className="px-0 text-primary-foreground underline">
            <a href="https://airbnb.com">{t.consent.decline}</a>
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default ConsentBanner;
