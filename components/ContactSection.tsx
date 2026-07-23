"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Mail, Navigation, MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { business, dayOrder } from "@/content/business";
import { contactSchema, type ContactFormValues } from "@/lib/schemas";
import { Reveal } from "./Reveal";
import { OpenStatusBadge } from "./OpenStatusBadge";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const { dict } = useI18n();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [mapLoaded, setMapLoaded] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { reason: "appointment" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const whatsappHref = `https://wa.me/${business.whatsappHref}?text=${encodeURIComponent(dict.whatsapp.defaultMessage)}`;
  const c = dict.contact;

  return (
    <section id="contacto" className="bg-white py-20 dark:bg-plum-800 sm:py-28">
      <div className="container-app">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {c.eyebrow}
          </p>
          <h2 className="section-heading">{c.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{c.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 rounded-2xl border border-plum-600/10 bg-ivory-50 p-6 shadow-card dark:border-ivory-100/10 dark:bg-plum-900 sm:p-8">
              <h3 className="font-display text-xl text-plum-600 dark:text-ivory-100">{c.formTitle}</h3>

              <fieldset className="flex flex-wrap gap-2" aria-label={c.labels.reason}>
                {(["appointment", "general"] as const).map((value, i) => (
                  <label
                    key={value}
                    className="flex cursor-pointer items-center gap-2 rounded-full border border-plum-600/20 px-4 py-2 text-sm has-[:checked]:border-blush-500 has-[:checked]:bg-blush-500/10 dark:border-ivory-100/20"
                  >
                    <input type="radio" value={value} {...register("reason")} className="accent-blush-500" />
                    {c.reasons[i]}
                  </label>
                ))}
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                    {c.labels.name}
                  </label>
                  <input
                    id="name"
                    {...register("name")}
                    aria-invalid={!!errors.name}
                    className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                    {c.labels.phone}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    aria-invalid={!!errors.phone}
                    className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                  {c.labels.email}
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                  className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                  {c.labels.message}
                </label>
                <textarea
                  id="message"
                  rows={4}
                  {...register("message")}
                  aria-invalid={!!errors.message}
                  className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-blush-500 px-6 py-3 text-sm font-semibold text-ivory-50 shadow-soft transition-colors hover:bg-blush-600 disabled:opacity-60"
              >
                {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === "sending" ? c.labels.sending : c.labels.submit}
              </button>

              {status === "success" && (
                <p role="status" className="flex items-center gap-2 text-sm text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" /> {c.labels.success}
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-sm text-red-600">
                  {c.labels.error}
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <div className="rounded-2xl border border-plum-600/10 p-6 dark:border-ivory-100/10">
              <p className="mb-4 flex items-center gap-2 font-display text-lg text-plum-600 dark:text-ivory-100">
                <MapPin className="h-5 w-5 text-blush-600 dark:text-blush-300" /> {c.addressTitle}
              </p>
              <p className="text-sm text-ink/75 dark:text-ivory-100/75">{business.address.full}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={business.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600 underline underline-offset-4 dark:text-blush-300"
                >
                  <Navigation className="h-4 w-4" /> {c.mapCta}
                </a>
                <a
                  href={`tel:${business.phoneHref}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600 underline underline-offset-4 dark:text-blush-300"
                >
                  <Phone className="h-4 w-4" /> {business.phone}
                </a>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600 underline underline-offset-4 dark:text-blush-300"
                >
                  <Mail className="h-4 w-4" /> {business.email}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 underline underline-offset-4"
                >
                  <MessageCircle className="h-4 w-4" /> {c.whatsappCta}
                </a>
              </div>

              {/* Lazy-loaded Google Maps embed — no API key required. */}
              <div className="relative mt-5 aspect-video overflow-hidden rounded-xl bg-ivory-200 dark:bg-plum-700">
                {!mapLoaded && (
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm font-medium text-plum-600 dark:text-ivory-100"
                  >
                    <MapPin className="h-6 w-6" />
                    Ver mapa
                  </button>
                )}
                {mapLoaded && (
                  <iframe
                    title="Mapa GAL NAILS"
                    src={business.mapsEmbedSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-plum-600/10 p-6 dark:border-ivory-100/10">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-display text-lg text-plum-600 dark:text-ivory-100">{c.hoursTitle}</p>
                <OpenStatusBadge />
              </div>
              <ul className="space-y-1.5 text-sm">
                {dayOrder.map((day) => {
                  const slots = business.hours[day];
                  const isToday = dayOrder[(new Date().getDay() + 6) % 7] === day;
                  return (
                    <li
                      key={day}
                      className={cn(
                        "flex justify-between gap-4 rounded-lg px-2 py-1",
                        isToday && "bg-blush-500/10 font-semibold",
                      )}
                    >
                      <span className="text-ink/80 dark:text-ivory-100/80">{c.days[day]}</span>
                      <span className="text-right text-ink/70 dark:text-ivory-100/70">
                        {slots.length === 0 ? c.closed : slots.map((s) => s.join(" – ")).join(" / ")}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
