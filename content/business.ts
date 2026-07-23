// ---------------------------------------------------------------------------
// GAL NAILS — datos objetivos del negocio (no traducibles).
// Edita aquí teléfonos, dirección, horarios, redes sociales e imágenes.
// Los textos (titulares, descripciones, etc.) viven en /content/dictionaries.
// ---------------------------------------------------------------------------

export const business = {
  name: "GAL NAILS",
  legalName: "GAL NAILS", // TODO: confirmar razón social / NIF para el aviso legal
  claim: "Estudio de manicura y pedicura en Santa Coloma de Gramenet",
  address: {
    street: "Av. de la Generalitat, 27",
    postalCode: "08922",
    city: "Santa Coloma de Gramenet",
    province: "Barcelona",
    country: "España",
    full: "Av. de la Generalitat, 27, 08922 Santa Coloma de Gramenet, Barcelona",
  },
  // TODO: confirmar coordenadas exactas del local con el cliente (estas son una
  // aproximación sobre Av. de la Generalitat, Santa Coloma de Gramenet).
  geo: {
    lat: 41.4514,
    lng: 2.2081,
  },
  // TODO (dato inventado, a confirmar por el cliente): número de teléfono fijo real.
  phone: "93 386 45 12",
  phoneHref: "+34933864512",
  // TODO (dato inventado, a confirmar por el cliente): número de WhatsApp/móvil real.
  whatsapp: "699 214 587",
  whatsappHref: "34699214587",
  // TODO (dato inventado, a confirmar por el cliente): email real de contacto.
  email: "hola@galnails.es",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Av.+de+la+Generalitat,+27,+08922+Santa+Coloma+de+Gramenet,+Barcelona&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Av.+de+la+Generalitat,+27,+08922+Santa+Coloma+de+Gramenet,+Barcelona",
  googleReviewsUrl: "https://www.google.com/maps/place/?q=place_id:TODO_GOOGLE_PLACE_ID", // TODO: sustituir por el enlace real al Perfil de Empresa de Google
  founded: 2016, // TODO: confirmar año real de apertura
  // Horario semanal usado tanto para pintar la tabla como para calcular
  // "Abierto ahora / Cerrado" en tiempo real. 24h, franjas [inicio, fin].
  // Un día con array vacío = cerrado.
  hours: {
    mon: [["10:00", "14:00"], ["16:00", "20:00"]],
    tue: [["10:00", "14:00"], ["16:00", "20:00"]],
    wed: [["10:00", "14:00"], ["16:00", "20:00"]],
    thu: [["10:00", "14:00"], ["16:00", "20:00"]],
    fri: [["10:00", "14:00"], ["16:00", "20:00"]],
    sat: [["10:00", "14:00"]],
    sun: [],
  } as Record<string, [string, string][]>,
  social: {
    // TODO: pendiente de que el cliente facilite sus perfiles reales.
    instagram: "",
    facebook: "",
    tiktok: "",
  },
  // TODO: sustituir por analytics IDs reales cuando el cliente los facilite.
  analytics: {
    googleAnalyticsId: "", // ej. "G-XXXXXXXXXX"
    metaPixelId: "", // ej. "000000000000000"
  },
} as const;

export const dayOrder = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
