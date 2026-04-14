import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";

interface CelebrationOverlayProps {
  show: boolean;
  isCorrect: boolean;
}

export function CelebrationOverlay({ show, isCorrect }: CelebrationOverlayProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            {isCorrect ? (
              <div className="bg-green-500 rounded-full p-8 shadow-2xl">
                <CheckCircle2 className="h-24 w-24 text-white" strokeWidth={3} />
              </div>
            ) : (
              <div className="bg-red-500 rounded-full p-8 shadow-2xl">
                <XCircle className="h-24 w-24 text-white" strokeWidth={3} />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
