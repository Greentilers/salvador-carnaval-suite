import { parseISO } from "date-fns";
import data from "@/data/availability.json";

type Range = { from: string; to: string };

// parseISO lê "AAAA-MM-DD" como dia local. new Date("AAAA-MM-DD") leria como UTC e marcaria o dia anterior no Brasil.
export const toRange = ({ from, to }: Range) => ({ from: parseISO(from), to: parseISO(to) });

// Período em que o apartamento aceita reservas. Fora dele, todo dia aparece como ocupado.
export const open = toRange(data.open);

// Períodos já reservados, com `from` e `to` inclusos.
export const booked = (data.booked as Range[]).map(toRange);
