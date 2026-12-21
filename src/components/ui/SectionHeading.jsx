import { motion } from 'framer-motion';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment =
    align === 'center'
      ? 'text-center items-center mx-auto max-w-2xl'
      : 'text-left items-start max-w-xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${
            light
              ? 'bg-pure-white/15 text-vanilla-cream border border-pure-white/20'
              : 'bg-pure-white/85 text-chocolate-brown/85 border border-chocolate-brown/10 shadow-sm'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              light ? 'bg-strawberry-pink' : 'bg-strawberry-pink'
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.02em] ${
          light ? 'text-vanilla-cream' : 'text-chocolate-brown'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-vanilla-cream/80' : 'text-chocolate-brown/75'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
