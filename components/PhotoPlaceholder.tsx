"use client";

import { Camera, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// TODO(fotos reales): este componente sustituye temporalmente a las fotos
// reales del centro (local, equipo, trabajos de uñas) mientras el cliente no
// las facilita. Cuando lleguen las fotos reales, basta con añadir la ruta de
// imagen en el campo `image` del contenido correspondiente (/content/*) — los
// componentes de sección ya están preparados para renderizar un <Image> de
// next/image en su lugar automáticamente. No haría falta tocar este archivo.
// ---------------------------------------------------------------------------

const TONES = {
  plum: "from-plum-500 via-plum-600 to-plum-800",
  blush: "from-blush-200 via-blush-300 to-plum-500",
  gold: "from-gold-200 via-gold-300 to-plum-600",
  ivory: "from-ivory-200 via-blush-200 to-plum-400",
} as const;

type Props = {
  label: string;
  icon?: LucideIcon;
  tone?: keyof typeof TONES;
  className?: string;
  captioned?: boolean;
};

export function PhotoPlaceholder({
  label,
  icon: Icon = Camera,
  tone = "plum",
  className,
  captioned = true,
}: Props) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br",
        TONES[tone],
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 80% 70%, white 0, transparent 35%)",
        }}
      />
      <Icon aria-hidden className="h-10 w-10 text-white/70 sm:h-14 sm:w-14" strokeWidth={1.25} />
      {captioned && (
        <span className="absolute bottom-2 left-2 right-2 flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-medium leading-tight text-white/90 backdrop-blur-sm sm:text-xs">
          <Camera aria-hidden className="h-3 w-3 shrink-0" />
          <span className="truncate">TODO foto real: {label}</span>
        </span>
      )}
    </div>
  );
}
