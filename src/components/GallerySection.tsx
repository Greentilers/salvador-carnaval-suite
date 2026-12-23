import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { rooms, tour } from "@/lib/photos";
import { cn } from "@/lib/utils";

// No desktop cada cômodo mostra 3 fotos; o resto abre pelo "+N". No celular a faixa inteira desliza.
const PREVIEW = 3;

const navButton =
  "absolute top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/80 hover:text-white sm:block";

const GallerySection = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef(0);

  const step = (delta: number) =>
    setOpen((i) => (i === null ? i : (i + delta + tour.length) % tour.length));

  const current = open === null ? null : tour[open];

  return (
    <section className="py-16 md:py-24">
      <h2 className="mx-auto max-w-6xl px-5 text-3xl font-extrabold tracking-tight md:text-5xl">
        {t.gallery.title}
      </h2>

      {rooms.map((room) => {
        const first = tour.findIndex((p) => p.room === room);
        const photos = tour.filter((p) => p.room === room);
        const hidden = photos.length - PREVIEW;

        return (
          <div key={room} className="mx-auto mt-10 max-w-6xl md:mt-12 md:px-5">
            <h3 className="flex items-baseline gap-3 px-5 text-xl font-bold md:px-0 md:text-2xl">
              {t.gallery.rooms[room]}
              <span className="text-base font-normal text-muted-foreground">
                {photos.length} {t.gallery.photos}
              </span>
            </h3>
            <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
              {photos.map((photo, k) => (
                <li
                  key={photo.src}
                  className={cn("w-[85%] shrink-0 snap-center md:w-auto", k >= PREVIEW && "md:hidden")}
                >
                  <button
                    onClick={() => setOpen(first + k)}
                    className="relative block w-full overflow-hidden rounded-xl"
                  >
                    <img
                      src={photo.src}
                      alt={`${t.gallery.rooms[room]} ${k + 1}`}
                      width={1200}
                      height={554}
                      loading="lazy"
                      className="aspect-[1200/554] w-full object-cover"
                    />
                    {k === PREVIEW - 1 && hidden > 0 && (
                      <span className="absolute inset-0 hidden items-center justify-center bg-primary/70 text-3xl font-bold text-primary-foreground md:flex">
                        +{hidden}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <Dialog.Root open={current !== null} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/95" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 text-white outline-none"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") step(-1);
              if (e.key === "ArrowRight") step(1);
            }}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            }}
          >
            {current && (
              <>
                <img
                  src={current.src}
                  alt=""
                  className="max-h-[80dvh] w-full max-w-6xl object-contain"
                />
                <Dialog.Title className="flex gap-3 text-sm text-white/80">
                  {t.gallery.rooms[current.room]}
                  <span>
                    {open! + 1} / {tour.length}
                  </span>
                </Dialog.Title>
              </>
            )}
            <Dialog.Close
              aria-label={t.gallery.close}
              className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white/80 hover:text-white"
            >
              <X className="h-7 w-7" />
            </Dialog.Close>
            <button onClick={() => step(-1)} aria-label={t.gallery.prev} className={cn(navButton, "left-3")}>
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button onClick={() => step(1)} aria-label={t.gallery.next} className={cn(navButton, "right-3")}>
              <ChevronRight className="h-8 w-8" />
            </button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
};

export default GallerySection;
