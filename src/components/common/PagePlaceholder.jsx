import { ArrowLeft, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

/**
 * Clean placeholder rendered for upcoming pages until explicitly approved.
 */
export function PagePlaceholder({ pageName }) {
  return (
    <section className="relative py-24 sm:py-32 cream-pattern overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-strawberry-pink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-soft-mint/45 blur-3xl"
      />
      <div className="relative mx-auto max-w-2xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2.25rem] bg-pure-white/90 p-10 sm:p-14 border border-chocolate-brown/8 shadow-[var(--shadow-cream)]"
        >
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-ice-cream-peach/80 text-chocolate-brown">
            <Clock className="h-6 w-6" />
          </div>
          <span className="inline-block rounded-full bg-soft-mint/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-brown">
            Next Stage Ready
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-chocolate-brown">
            {pageName} Page
          </h1>
          <p className="mt-4 text-base leading-relaxed text-chocolate-brown/75">
            This page is queued for the next approval step. Once the Home Page is reviewed
            and approved, we will craft the full {pageName} experience with the same care
            and real Janta Ice Cream details.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
