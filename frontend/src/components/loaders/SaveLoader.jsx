// SaveLoader — inline button spinner used during save/update states
// Drop-in replacement for plain "Saving..." text

import { motion } from "framer-motion";

function SaveLoader({ label = "Saving..." }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <motion.span
        className="inline-flex"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-current"
        >
          <circle
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
          <path
            d="M14 8a6 6 0 0 0-6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.span>
      {label}
    </span>
  );
}

export default SaveLoader;
