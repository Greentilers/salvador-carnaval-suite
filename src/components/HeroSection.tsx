import { useLanguage } from "@/context/LanguageContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import vista from "@/assets/fotos/01-vista.webp";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <header>
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-24 md:pb-14 md:pt-28">
          <h1 className="max-w-[20ch] text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <div className="mt-6 flex flex-col items-start gap-8 md:mt-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg text-primary-foreground/80 md:text-xl">
              {t.hero.subtitle}
            </p>
            <WhatsAppButton label={t.hero.cta} className="px-7 py-4 text-lg md:shrink-0" />
          </div>
        </div>
      </div>

      {/* A foto fica metade sobre o azul, metade sobre o branco. */}
      <div className="bg-[linear-gradient(hsl(var(--primary))_50%,transparent_50%)]">
        <div className="mx-auto max-w-6xl px-5">
          <img
            src={vista}
            alt={t.hero.imgAlt}
            width={1200}
            height={554}
            className="aspect-[4/3] w-full rounded-2xl object-cover sm:aspect-[1200/554]"
          />
        </div>
      </div>

      <ul className="mx-auto grid max-w-6xl gap-x-6 gap-y-4 px-5 py-8 sm:grid-cols-3 md:py-10">
        {t.hero.facts.map((fact) => (
          <li key={fact} className="border-l-2 border-accent pl-4 font-medium md:text-lg">
            {fact}
          </li>
        ))}
      </ul>
    </header>
  );
};

export default HeroSection;
