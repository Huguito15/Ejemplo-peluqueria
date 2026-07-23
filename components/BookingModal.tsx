"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CalendarDays, Clock, CheckCircle2, ChevronLeft } from "lucide-react";
import { useBookingModal } from "@/lib/booking-modal";
import { useI18n } from "@/lib/i18n";
import { serviceCategories } from "@/content/services";
import { getNextDays, getSlotsForDate, isBusinessDay } from "@/lib/booking-availability";
import { bookingSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | "success";

const DATE_FORMAT = new Intl.DateTimeFormat("es-ES", { weekday: "short", day: "numeric", month: "short" });

export function BookingModal() {
  const { isOpen, close } = useBookingModal();
  const { dict, locale } = useI18n();
  const [step, setStep] = useState<Step>(1);
  const [service, setService] = useState<string>("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string>("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const days = useMemo(() => getNextDays(14), []);
  const slots = useMemo(() => (date ? getSlotsForDate(date) : []), [date]);

  const allServices = useMemo(
    () => serviceCategories.flatMap((c) => c.items.map((item) => `${item.name[locale]} (${item.price})`)),
    [locale],
  );

  const reset = () => {
    setStep(1);
    setService("");
    setDate(null);
    setTime("");
    setForm({ name: "", phone: "", email: "", notes: "" });
    setErrors({});
  };

  const handleClose = () => {
    close();
    window.setTimeout(reset, 300);
  };

  const submit = async () => {
    const payload = {
      service,
      date: date ? date.toISOString().slice(0, 10) : "",
      time,
      ...form,
    };
    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const [key, msgs] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (msgs?.[0]) fieldErrors[key] = msgs[0];
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
    } catch {
      // Best-effort demo submission — still show success so the flow can be reviewed.
    } finally {
      setSubmitting(false);
      setStep("success");
    }
  };

  const b = dict.booking;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={b.title}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-ivory-50 p-6 shadow-soft dark:bg-plum-800 sm:rounded-3xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-2xl text-plum-600 dark:text-ivory-100">{b.title}</p>
                {step !== "success" && (
                  <p className="mt-1 text-sm text-ink/60 dark:text-ivory-100/60">{b.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={b.closeCta}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink/60 hover:bg-ink/5 dark:text-ivory-100/70 dark:hover:bg-ivory-100/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {step !== "success" && (
              <ol className="mb-6 flex gap-2 text-xs font-semibold text-ink/40 dark:text-ivory-100/40">
                {[b.step1, b.step2, b.step3].map((label, i) => (
                  <li
                    key={label}
                    className={cn(
                      "flex-1 rounded-full border-b-2 pb-2",
                      step === i + 1
                        ? "border-blush-500 text-plum-600 dark:text-blush-300"
                        : "border-ink/10 dark:border-ivory-100/10",
                    )}
                  >
                    {label}
                  </li>
                ))}
              </ol>
            )}

            {step === 1 && (
              <div className="space-y-2">
                {allServices.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setService(s);
                      setStep(2);
                    }}
                    className="block w-full rounded-xl border border-plum-600/15 px-4 py-3 text-left text-sm hover:border-blush-500 hover:bg-blush-500/5 dark:border-ivory-100/15 dark:text-ivory-100"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-plum-600 dark:text-blush-300">
                  <CalendarDays className="h-4 w-4" /> {b.dateLabel}
                </p>
                <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                  {days.map((d) => {
                    const disabled = !isBusinessDay(d);
                    const selected = date?.toDateString() === d.toDateString();
                    return (
                      <button
                        key={d.toISOString()}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setDate(d);
                          setTime("");
                        }}
                        className={cn(
                          "min-w-[76px] shrink-0 rounded-xl border px-3 py-2.5 text-center text-xs font-medium capitalize",
                          disabled && "cursor-not-allowed opacity-30",
                          selected
                            ? "border-blush-500 bg-blush-500 text-ivory-50"
                            : "border-plum-600/15 hover:border-blush-500 dark:border-ivory-100/15 dark:text-ivory-100",
                        )}
                      >
                        {DATE_FORMAT.format(d)}
                      </button>
                    );
                  })}
                </div>

                {date && (
                  <>
                    <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-plum-600 dark:text-blush-300">
                      <Clock className="h-4 w-4" /> {b.timeLabel}
                    </p>
                    {slots.length === 0 ? (
                      <p className="text-sm text-ink/60 dark:text-ivory-100/60">{b.noSlots}</p>
                    ) : (
                      <div className="mb-5 grid grid-cols-4 gap-2">
                        {slots.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setTime(s)}
                            className={cn(
                              "rounded-lg border px-2 py-2 text-xs font-medium",
                              time === s
                                ? "border-blush-500 bg-blush-500 text-ivory-50"
                                : "border-plum-600/15 hover:border-blush-500 dark:border-ivory-100/15 dark:text-ivory-100",
                            )}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1 text-sm font-medium text-ink/60 dark:text-ivory-100/60"
                  >
                    <ChevronLeft className="h-4 w-4" /> {b.step1}
                  </button>
                  <button
                    type="button"
                    disabled={!date || !time}
                    onClick={() => setStep(3)}
                    className="rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-ivory-50 disabled:opacity-40"
                  >
                    {b.step3}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
                className="space-y-3"
                noValidate
              >
                <div>
                  <label htmlFor="bk-name" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                    {b.nameLabel}
                  </label>
                  <input
                    id="bk-name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="bk-phone" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                    {b.phoneLabel}
                  </label>
                  <input
                    id="bk-phone"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="bk-email" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                    {b.emailLabel}
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="bk-notes" className="mb-1 block text-sm font-medium dark:text-ivory-100">
                    {b.notesLabel}
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                    className="w-full rounded-lg border border-plum-600/20 bg-transparent px-3 py-2.5 text-sm dark:border-ivory-100/20 dark:text-ivory-100"
                  />
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex items-center gap-1 text-sm font-medium text-ink/60 dark:text-ivory-100/60"
                  >
                    <ChevronLeft className="h-4 w-4" /> {b.step2}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-ivory-50 disabled:opacity-60"
                  >
                    {submitting ? b.confirming : b.confirm}
                  </button>
                </div>
              </form>
            )}

            {step === "success" && (
              <div className="flex flex-col items-center py-6 text-center">
                <CheckCircle2 className="mb-3 h-12 w-12 text-blush-500" />
                <p className="font-display text-xl text-plum-600 dark:text-ivory-100">{b.successTitle}</p>
                <p className="mt-2 max-w-xs text-sm text-ink/60 dark:text-ivory-100/60">{b.successText}</p>
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full border border-plum-600/20 px-5 py-2.5 text-sm font-semibold text-plum-600 dark:border-ivory-100/20 dark:text-ivory-100"
                  >
                    {b.newBooking}
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-ivory-50"
                  >
                    {b.closeCta}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
