import { useLanguage } from "@/context/LanguageContext";

const LocationSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
            {t.location.title}
          </h2>
          <p className="mt-5 text-lg text-primary-foreground/80">{t.location.lead}</p>
          <ul className="mt-8 space-y-2 border-l-2 border-accent pl-4 text-lg">
            {t.location.addresses.map((address) => (
              <li key={address}>{address}</li>
            ))}
          </ul>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8!2d-38.5145!3d-12.9867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7161b1!2sLargo%202%20de%20Julho%2C%20Salvador%20-%20BA!5e0!3m2!1spt-BR!2sbr!4v1"
          className="h-[360px] w-full rounded-2xl border-0 md:h-[440px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={t.location.mapTitle}
        />
      </div>
    </section>
  );
};

export default LocationSection;
