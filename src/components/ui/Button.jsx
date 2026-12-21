import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-chocolate-brown text-vanilla-cream hover:bg-[#49291e] shadow-[0_12px_28px_-10px_rgba(91,53,40,0.45)]',
  secondary:
    'bg-strawberry-pink text-chocolate-brown hover:bg-[#efa7b6] shadow-[0_12px_28px_-12px_rgba(91,53,40,0.22)]',
  outline:
    'bg-pure-white/80 text-chocolate-brown border border-chocolate-brown/20 hover:border-chocolate-brown/50 hover:bg-pure-white',
  cream:
    'bg-vanilla-cream text-chocolate-brown hover:bg-pure-white shadow-[0_14px_30px_-14px_rgba(0,0,0,0.25)]',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-[15px]',
  lg: 'px-7 py-3.5 text-[15px] sm:text-base',
};

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-chocolate-brown/50 focus-visible:ring-offset-2 focus-visible:ring-offset-vanilla-cream cursor-pointer ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
}
