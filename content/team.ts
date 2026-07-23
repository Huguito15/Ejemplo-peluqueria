import type { LocalizedText } from "./types";

// ---------------------------------------------------------------------------
// TODO(equipo real): nombres, fotos, años de experiencia y biografías son
// contenido de ejemplo generado para la maqueta. Sustituir por el equipo,
// las fotos y las especialidades reales de GAL NAILS antes de publicar.
// ---------------------------------------------------------------------------

export type TeamMember = {
  name: string;
  role: LocalizedText;
  years: LocalizedText;
  bio: LocalizedText;
  image?: string; // ruta en /public/images cuando haya foto real
};

export const team: TeamMember[] = [
  {
    name: "Yessica “Gal” Fernández",
    role: { es: "Fundadora y técnica en uñas", ca: "Fundadora i tècnica en ungles" },
    years: { es: "12 años de experiencia", ca: "12 anys d'experiència" },
    bio: {
      es: "Fundó GAL NAILS con la idea de crear un espacio de barrio donde cuidarse fuera fácil y cercano. Especialista en nail art y diseños personalizados.",
      ca: "Va fundar GAL NAILS amb la idea de crear un espai de barri on cuidar-se fos fàcil i proper. Especialista en nail art i dissenys personalitzats.",
    },
  },
  {
    name: "Estefanía Ruiz",
    role: { es: "Especialista en manicura rusa y semipermanente", ca: "Especialista en manicura russa i semipermanent" },
    years: { es: "8 años de experiencia", ca: "8 anys d'experiència" },
    bio: {
      es: "Perfeccionista con la cutícula y con mano especial para dejar el esmaltado impecable hasta la última semana.",
      ca: "Perfeccionista amb la cutícula i amb mà especial per deixar l'esmalt impecable fins a l'última setmana.",
    },
  },
  {
    name: "Noor El Amrani",
    role: { es: "Especialista en uñas acrílicas y pedicura spa", ca: "Especialista en ungles acríliques i pedicura spa" },
    years: { es: "6 años de experiencia", ca: "6 anys d'experiència" },
    bio: {
      es: "Formada en las últimas técnicas de esculpido, cuida cada detalle para que la extensión dure y luzca natural.",
      ca: "Formada en les últimes tècniques d'esculpit, cuida cada detall perquè l'extensió duri i llueixi natural.",
    },
  },
];
