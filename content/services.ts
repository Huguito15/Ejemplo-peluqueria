import type { LocalizedText } from "./types";

// ---------------------------------------------------------------------------
// Servicios y precios de GAL NAILS.
// Contenido de ejemplo generado para la maqueta — a validar/ajustar con la
// carta de servicios y tarifas reales del centro antes de publicar.
// `icon` referencia un icono de lucide-react (ver ServicesSection.tsx).
// ---------------------------------------------------------------------------

export type ServiceItem = {
  name: LocalizedText;
  price: string;
  description?: LocalizedText;
};

export type ServiceCategory = {
  id: string;
  icon: "Sparkles" | "Gem" | "Palette" | "Footprints" | "Eye" | "HeartHandshake";
  title: LocalizedText;
  description: LocalizedText;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "manicura",
    icon: "Sparkles",
    title: { es: "Manicura", ca: "Manicura" },
    description: {
      es: "Cuidado completo de manos y uñas naturales, con el acabado que prefieras.",
      ca: "Cura completa de mans i ungles naturals, amb l'acabat que prefereixis.",
    },
    items: [
      {
        name: { es: "Manicura semipermanente", ca: "Manicura semipermanent" },
        price: "22€",
        description: {
          es: "Esmaltado de larga duración con brillo intacto hasta 3 semanas.",
          ca: "Esmalt de llarga durada amb brillantor intacta fins a 3 setmanes.",
        },
      },
      {
        name: { es: "Manicura rusa", ca: "Manicura russa" },
        price: "28€",
        description: {
          es: "Técnica en seco milimétrica para una cutícula perfecta y un acabado impecable.",
          ca: "Tècnica en sec mil·limètrica per a una cutícula perfecta i un acabat impecable.",
        },
      },
      {
        name: { es: "Manicura spa", ca: "Manicura spa" },
        price: "25€",
        description: {
          es: "Exfoliación, masaje e hidratación profunda además del esmaltado.",
          ca: "Exfoliació, massatge i hidratació profunda a més de l'esmalt.",
        },
      },
    ],
  },
  {
    id: "extensiones",
    icon: "Gem",
    title: { es: "Uñas de gel y acrílicas", ca: "Ungles de gel i acríliques" },
    description: {
      es: "Extensión y esculpido para unas uñas más largas, fuertes y resistentes.",
      ca: "Extensió i esculpit per a unes ungles més llargues, fortes i resistents.",
    },
    items: [
      { name: { es: "Uñas de gel esculpidas", ca: "Ungles de gel esculpides" }, price: "35€" },
      { name: { es: "Uñas acrílicas", ca: "Ungles acríliques" }, price: "38€" },
      { name: { es: "Relleno de gel o acrílico", ca: "Reompliment de gel o acrílic" }, price: "25€" },
      { name: { es: "Retirada profesional", ca: "Retirada professional" }, price: "10€" },
    ],
  },
  {
    id: "nailart",
    icon: "Palette",
    title: { es: "Nail art y diseño", ca: "Nail art i disseny" },
    description: {
      es: "Del clásico francés al diseño más personalizado, uña a uña.",
      ca: "Del clàssic francès al disseny més personalitzat, ungla a ungla.",
    },
    items: [
      { name: { es: "Decoración / diseño (por uña)", ca: "Decoració / disseny (per ungla)" }, price: "desde 1€" },
      { name: { es: "French / Babyboomer", ca: "French / Babyboomer" }, price: "+5€" },
      { name: { es: "Nail art 3D, piedras, cat eye", ca: "Nail art 3D, pedres, cat eye" }, price: "desde 3€/uña" },
    ],
  },
  {
    id: "pedicura",
    icon: "Footprints",
    title: { es: "Pedicura", ca: "Pedicura" },
    description: {
      es: "Pies cuidados, hidratados y listos para lucirse todo el año.",
      ca: "Peus cuidats, hidratats i preparats per lluir-se tot l'any.",
    },
    items: [
      { name: { es: "Pedicura spa completa", ca: "Pedicura spa completa" }, price: "30€" },
      { name: { es: "Pedicura + esmaltado semipermanente", ca: "Pedicura + esmalt semipermanent" }, price: "38€" },
      { name: { es: "Pedicura express", ca: "Pedicura express" }, price: "20€" },
    ],
  },
  {
    id: "mirada",
    icon: "Eye",
    title: { es: "Cejas y pestañas", ca: "Celles i pestanyes" },
    description: {
      es: "El complemento perfecto para una mirada cuidada.",
      ca: "El complement perfecte per a una mirada cuidada.",
    },
    items: [
      { name: { es: "Diseño y tinte de cejas", ca: "Disseny i tint de celles" }, price: "15€" },
      { name: { es: "Laminado de cejas", ca: "Laminat de celles" }, price: "20€" },
      { name: { es: "Extensión de pestañas pelo a pelo", ca: "Extensió de pestanyes pèl a pèl" }, price: "45€" },
    ],
  },
  {
    id: "tratamientos",
    icon: "HeartHandshake",
    title: { es: "Tratamientos y refuerzo", ca: "Tractaments i reforç" },
    description: {
      es: "Para uñas débiles o dañadas que necesitan un plus de cuidado.",
      ca: "Per a ungles febles o malmeses que necessiten un plus de cura.",
    },
    items: [
      { name: { es: "Tratamiento fortalecedor", ca: "Tractament enfortidor" }, price: "12€" },
      { name: { es: "Parafina para manos", ca: "Parafina per a mans" }, price: "10€" },
    ],
  },
];
