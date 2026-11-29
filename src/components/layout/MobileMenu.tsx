import { motion } from "motion/react";
import type { Variants } from "motion/react";

import { BOOK_CALL_URL, NAV_ITEMS } from "#/data";

import GlassButton from "../ui/GlassButton";
import NameMark from "../ui/NameMark";

interface MobileMenuProps {
  onNavigate: (target: string) => void;
  onClose: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.2 },
  },
};

export default function MobileMenu({ onNavigate, onClose }: MobileMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-ink/95 fixed inset-0 z-50 flex flex-col px-6 py-6 backdrop-blur-xl sm:px-10"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            onNavigate("#home");
            onClose();
          }}
          aria-label="Dhruv Krishna Vaid, back to top"
        >
          <NameMark className="-my-4 -ml-4 w-52" />
        </button>

        <button
          onClick={onClose}
          aria-label="Close menu"
          className="group border-ice/15 bg-ice/[0.07] hover:border-ice/45 hover:bg-ice/[0.13] relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(134,169,201,0.2)]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-white"
          >
            <path
              d="M18 6L6 18M6 6l12 12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        exit="exit"
        className="my-auto flex flex-col items-center justify-center gap-6"
      >
        {NAV_ITEMS.map((item) => (
          <motion.button
            key={item.label}
            variants={itemVariants}
            whileHover={{ scale: 1.05, x: 4 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => {
              onNavigate(item.href);
              onClose();
            }}
            className="font-display text-text/90 text-5xl transition-colors hover:text-white sm:text-6xl"
          >
            {item.label}
          </motion.button>
        ))}

        <motion.div variants={itemVariants}>
          <GlassButton
            href={BOOK_CALL_URL}
            variant="solid"
            onClick={onClose}
            className="mt-6 px-7 py-3.5"
          >
            Book a call
          </GlassButton>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
