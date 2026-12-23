import { differenceInCalendarMonths, max } from "date-fns";
import { enUS, es, ptBR } from "date-fns/locale";
import type { DayContentProps } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { useLanguage } from "@/context/LanguageContext";
import { booked, open } from "@/lib/availability";

const locales = { pt: ptBR, en: enUS, es };

// O risco no número não chega ao leitor de tela: o dia ocupado ganha o texto também.
const DayContent = ({ date, activeModifiers }: DayContentProps) => {
  const { t } = useLanguage();
  return (
    <>
      {date.getDate()}
      {activeModifiers.disabled && <span className="sr-only"> ({t.availability.booked})</span>}
    </>
  );
};

const AvailabilitySection = () => {
  const { t, language } = useLanguage();

  // Mostra do mês atual (ou do início do período) até o fim do período, sem navegação.
  const first = max([new Date(), open.from]);
  const months = differenceInCalendarMonths(open.to, first) + 1;
  if (months < 1) return null;

  return (
    // Sem espaço embaixo: o botão de reserva vem logo depois, com o espaço dele.
    <section className="pt-16 md:pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">{t.availability.title}</h2>
        <p className="mt-4 flex gap-6 text-lg">
          <span>
            <span aria-hidden className="font-bold">
              12
            </span>{" "}
            {t.availability.free}
          </span>
          <span className="text-muted-foreground">
            <span aria-hidden className="line-through">
              12
            </span>{" "}
            {t.availability.booked}
          </span>
        </p>
        <Calendar
          locale={locales[language]}
          defaultMonth={first}
          numberOfMonths={months}
          disableNavigation
          showOutsideDays={false}
          disabled={[{ before: first }, { after: open.to }, ...booked]}
          components={{ DayContent }}
          className="mt-10 p-0"
          classNames={{
            months: "grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3",
            month: "space-y-3",
            caption: "flex",
            caption_label: "text-lg font-bold capitalize",
            table: "w-full border-collapse font-bold",
            head_cell: "flex-1 text-sm font-normal text-muted-foreground",
            row: "mt-1 flex w-full",
            cell: "flex-1 p-0 text-center",
            day: "flex h-9 items-center justify-center",
            day_today: "",
            day_disabled: "font-normal text-muted-foreground line-through",
          }}
        />
      </div>
    </section>
  );
};

export default AvailabilitySection;
