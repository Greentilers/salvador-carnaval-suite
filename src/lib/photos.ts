// Fotos do anúncio em src/assets/fotos, nomeadas "NN-<cômodo>.webp".
// O NN mantém a ordem do tour dentro de cada cômodo.
const files = import.meta.glob<string>("@/assets/fotos/*.webp", {
  eager: true,
  import: "default",
});

export const rooms = [
  "sala",
  "cozinha",
  "quarto",
  "banheiro",
  "vista",
  "predio",
  "arredores",
] as const;

export type Room = (typeof rooms)[number];

const photos = Object.keys(files)
  .sort()
  .map((path) => ({
    src: files[path],
    room: path.match(/-(\w+)\.webp$/)?.[1] as Room,
  }));

export const tour = rooms.flatMap((room) => photos.filter((p) => p.room === room));
