import type { LocalizedText } from "./types";

// ---------------------------------------------------------------------------
// TODO(fotos reales): sustituir cada entrada por una fotografía real de los
// trabajos del estudio (ver `image`, vacío = se muestra un placeholder de
// marca). Mantén las categorías para que los filtros de la galería sigan
// funcionando igual.
// ---------------------------------------------------------------------------

export type GalleryCategory = "manicura" | "nailart" | "pedicura" | "antesdespues";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  label: LocalizedText;
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "manicura", label: { es: "Manicura rusa nude", ca: "Manicura russa nude" } },
  { id: "g2", category: "nailart", label: { es: "Nail art floral pastel", ca: "Nail art floral pastel" } },
  { id: "g3", category: "pedicura", label: { es: "Pedicura spa esmalte coral", ca: "Pedicura spa esmalt corall" } },
  { id: "g4", category: "nailart", label: { es: "Diseño cat eye dorado", ca: "Disseny cat eye daurat" } },
  { id: "g5", category: "manicura", label: { es: "French moderno", ca: "French modern" } },
  { id: "g6", category: "antesdespues", label: { es: "Antes y después: relleno de gel", ca: "Abans i després: reompliment de gel" } },
  { id: "g7", category: "nailart", label: { es: "Uñas 3D con piedras", ca: "Ungles 3D amb pedres" } },
  { id: "g8", category: "manicura", label: { es: "Semipermanente rojo clásico", ca: "Semipermanent vermell clàssic" } },
  { id: "g9", category: "pedicura", label: { es: "Pedicura express verano", ca: "Pedicura express estiu" } },
  { id: "g10", category: "antesdespues", label: { es: "Antes y después: retirada y reconstrucción", ca: "Abans i després: retirada i reconstrucció" } },
  { id: "g11", category: "nailart", label: { es: "Babyboomer con glitter", ca: "Babyboomer amb glitter" } },
  { id: "g12", category: "manicura", label: { es: "Uñas acrílicas almendra", ca: "Ungles acríliques ametlla" } },
];
