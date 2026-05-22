import {
  Upload,
  ScanSearch,
  FileSearch,
  Receipt,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";

import { useEffect, useState } from "react";

const loadingSteps = [
  {
    icon: Upload,
    title: "Uploading Invoice",
    description: "Preparing document for AI processing...",
  },

  {
    icon: ScanSearch,
    title: "Scanning Document",
    description: "Reading invoice structure and layout...",
  },

  {
    icon: FileSearch,
    title: "Extracting Fields",
    description: "Detecting vendor, totals, and invoice data...",
  },

  {
    icon: Receipt,
    title: "Structuring Data",
    description: "Organizing extracted invoice information...",
  },

  {
    icon: ShieldCheck,
    title: "Validating Results",
    description: "Calculating confidence and validating fields...",
  },

  {
    icon: Sparkles,
    title: "Finalizing Extraction",
    description: "Preparing clean structured invoice output...",
  },
];

function AIExtractionLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) =>
        prev === loadingSteps.length - 1 ? 0 : prev + 1,
      );
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  const activeStep = loadingSteps[currentStep];

  const Icon = activeStep.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="relative overflow-hidden w-full max-w-md rounded-3xl border border-zinc-200 bg-white shadow-2xl p-8">
        {/* glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-56 bg-zinc-200 rounded-full blur-3xl opacity-30"></div>

        {/* top badge */}
        <div className="relative flex items-center justify-center">
          <div className="px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-[11px] font-medium tracking-wide text-zinc-600 uppercase">
            AI Invoice Intelligence
          </div>
        </div>

        {/* animated content */}
        <div className="relative mt-10 h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.45,
              }}
              className="w-full flex flex-col items-center text-center"
            >
              {/* icon */}
              <div className="relative">
                <div className="absolute inset-0 rounded-[28px] bg-zinc-300 blur-2xl opacity-40 animate-pulse"></div>

                <motion.div
                  animate={{
                    y: [0, -4, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="relative w-20 h-20 rounded-[28px] bg-zinc-900 text-white flex items-center justify-center shadow-lg"
                >
                  <Icon size={34} />
                </motion.div>
              </div>

              {/* text */}
              <div className="mt-8">
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
                  {activeStep.title}
                </h2>

                <p className="text-sm text-zinc-500 leading-relaxed mt-3 max-w-[280px]">
                  {activeStep.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* animated loader line */}
        <div className="mt-4">
          <div className="h-1.5 rounded-full bg-zinc-100 overflow-hidden">
            <motion.div
              className="h-full bg-zinc-900 rounded-full"
              animate={{
                x: ["-100%", "300%"],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "35%",
              }}
            />
          </div>
        </div>

        {/* dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {loadingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentStep === index ? "w-8 bg-zinc-900" : "w-2 bg-zinc-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AIExtractionLoader;
