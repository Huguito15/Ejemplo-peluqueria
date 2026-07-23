import type { LocalizedText } from "./types";

export type BlogPost = {
  slug: string;
  tag: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  readTime: number;
  paragraphs: LocalizedText[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "alargar-manicura-semipermanente",
    tag: { es: "Cuidados", ca: "Cures" },
    title: {
      es: "5 trucos para que tu manicura semipermanente dure más",
      ca: "5 trucs perquè la teva manicura semipermanent duri més",
    },
    excerpt: {
      es: "Pequeños gestos del día a día que marcan la diferencia entre una manicura que aguanta 3 semanas y una que se descascarilla en unos días.",
      ca: "Petits gestos del dia a dia que marquen la diferència entre una manicura que aguanta 3 setmanes i una que es descantella en pocs dies.",
    },
    readTime: 4,
    paragraphs: [
      {
        es: "La manicura semipermanente puede durar tranquilamente entre 2 y 3 semanas, pero cómo la cuides en casa influye tanto como la técnica del profesional.",
        ca: "La manicura semipermanent pot durar tranquil·lament entre 2 i 3 setmanes, però com la cuidis a casa influeix tant com la tècnica del professional.",
      },
      {
        es: "Usa siempre guantes para fregar los platos o hacer tareas de limpieza: los productos químicos y el agua caliente son los principales enemigos del esmaltado.",
        ca: "Fes servir sempre guants per fregar els plats o fer tasques de neteja: els productes químics i l'aigua calenta són els principals enemics de l'esmalt.",
      },
      {
        es: "Hidrata la cutícula con aceite específico cada dos o tres días. Una cutícula hidratada retrasa el levantamiento del esmalte desde el borde.",
        ca: "Hidrata la cutícula amb oli específic cada dos o tres dies. Una cutícula hidratada retarda l'aixecament de l'esmalt des de la vora.",
      },
      {
        es: "Evita usar las uñas como herramienta (abrir latas, rascar etiquetas...). Y si notas que se levanta una esquina, mejor ven al estudio antes de que se enganche y se rompa la uña.",
        ca: "Evita fer servir les ungles com a eina (obrir llaunes, rascar etiquetes...). I si notes que s'aixeca una cantonada, millor vine a l'estudi abans que s'enganxi i es trenqui l'ungla.",
      },
    ],
  },
  {
    slug: "unas-debiles-que-hacer",
    tag: { es: "Salud de las uñas", ca: "Salut de les ungles" },
    title: {
      es: "Uñas débiles o quebradizas: qué hacer (y qué evitar)",
      ca: "Ungles febles o trencadisses: què fer (i què evitar)",
    },
    excerpt: {
      es: "Las causas más habituales de la fragilidad en las uñas y cómo un buen tratamiento profesional puede ayudarte a recuperarlas.",
      ca: "Les causes més habituals de la fragilitat a les ungles i com un bon tractament professional et pot ajudar a recuperar-les.",
    },
    readTime: 5,
    paragraphs: [
      {
        es: "Uñas que se parten en capas, que se doblan o que crecen muy despacio suelen tener el mismo origen: falta de hidratación, uso continuado de esmaltes agresivos o extensiones mal retiradas.",
        ca: "Ungles que es parteixen en capes, que es dobleguen o que creixen molt a poc a poc solen tenir el mateix origen: falta d'hidratació, ús continuat d'esmalts agressius o extensions mal retirades.",
      },
      {
        es: "En el estudio solemos recomendar espaciar los esmaltados semipermanentes con alguna sesión de tratamiento fortalecedor, especialmente después del verano o de llevar uñas de gel varios meses seguidos.",
        ca: "A l'estudi solem recomanar espaiar els esmalts semipermanents amb alguna sessió de tractament enfortidor, especialment després de l'estiu o de portar ungles de gel diversos mesos seguits.",
      },
      {
        es: "En casa, un buen aceite de cutículas cada noche y evitar quitar el esmalte tirando de él (siempre con quitaesmalte, nunca a mano) marca una diferencia enorme en pocas semanas.",
        ca: "A casa, un bon oli de cutícules cada nit i evitar treure l'esmalt estirant-lo (sempre amb llevataques, mai a mà) marca una diferència enorme en poques setmanes.",
      },
    ],
  },
  {
    slug: "gel-vs-acrilico",
    tag: { es: "Guía", ca: "Guia" },
    title: {
      es: "Uñas de gel o acrílicas: ¿cuál elegir?",
      ca: "Ungles de gel o acríliques: quina triar?",
    },
    excerpt: {
      es: "Diferencias reales entre ambas técnicas para que elijas la que mejor se adapta a tu día a día y al resultado que buscas.",
      ca: "Diferències reals entre totes dues tècniques perquè triïs la que millor s'adapta al teu dia a dia i al resultat que busques.",
    },
    readTime: 4,
    paragraphs: [
      {
        es: "El gel es más flexible y tiene un acabado más natural, ideal si quieres una extensión discreta o si tus uñas tienden a partirse con materiales más rígidos.",
        ca: "El gel és més flexible i té un acabat més natural, ideal si vols una extensió discreta o si les teves ungles tendeixen a trencar-se amb materials més rígids.",
      },
      {
        es: "El acrílico es más resistente y aguanta mejor si tienes las manos muy activas (trabajo manual, deporte, etc.), aunque el proceso de limado suele ser algo más intenso.",
        ca: "L'acrílic és més resistent i aguanta millor si tens les mans molt actives (feina manual, esport, etc.), tot i que el procés de llimat sol ser una mica més intens.",
      },
      {
        es: "En tu primera cita te preguntamos por tu rutina diaria y el largo que buscas para recomendarte la técnica que mejor se adapte, no la que sea más rápida de aplicar.",
        ca: "A la teva primera cita et preguntem per la teva rutina diària i la llargada que busques per recomanar-te la tècnica que millor s'adapti, no la que sigui més ràpida d'aplicar.",
      },
    ],
  },
  {
    slug: "preparar-manos-verano",
    tag: { es: "Temporada", ca: "Temporada" },
    title: {
      es: "Cómo preparar tus manos y pies para el verano",
      ca: "Com preparar les teves mans i peus per a l'estiu",
    },
    excerpt: {
      es: "La rutina que seguimos en el estudio antes de la temporada de sandalias y manga corta.",
      ca: "La rutina que seguim a l'estudi abans de la temporada de sandàlies i màniga curta.",
    },
    readTime: 3,
    paragraphs: [
      {
        es: "Antes del verano recomendamos empezar con una pedicura spa completa: exfoliación, eliminación de durezas y una hidratación profunda que deja el pie listo para las sandalias.",
        ca: "Abans de l'estiu recomanem començar amb una pedicura spa completa: exfoliació, eliminació de duresses i una hidratació profunda que deixa el peu a punt per a les sandàlies.",
      },
      {
        es: "En manos, los tonos semipermanentes claros o los diseños con toques metalizados son tendencia cada temporada de calor, y además disimulan mejor el roce diario.",
        ca: "A les mans, els tons semipermanents clars o els dissenys amb tocs metal·litzats són tendència cada temporada de calor, i a més dissimulen millor el fregament diari.",
      },
      {
        es: "Si vas a viajar, planifica tu cita con margen: para uñas de gel o acrílicas recomendamos no dejarlo para el último día por si necesitas algún ajuste.",
        ca: "Si viatjaràs, planifica la teva cita amb marge: per a ungles de gel o acríliques recomanem no deixar-ho per a l'últim dia per si necessites algun ajust.",
      },
    ],
  },
];
