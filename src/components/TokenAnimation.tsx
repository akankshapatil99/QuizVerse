import { motion } from "motion/react";
import { Coins } from "lucide-react";
import { useEffect } from "react";
import { soundEffects } from "../utils/soundEffects";

interface TokenAnimationProps {
  show: boolean;
  amount: number;
}

export function TokenAnimation({ show, amount }: TokenAnimationProps) {
  useEffect(() => {
    if (show) {
      soundEffects.playTokenCollect();
    }
  }, [show]);

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-6 py-3 rounded-full shadow-2xl"
        initial={{ scale: 0, y: 0 }}
        animate={{ 
          scale: [0, 1.2, 1],
          y: [0, -20, -40]
        }}
        transition={{ duration: 1 }}
      >
        <motion.div
          animate={{ rotate: [0, 360, 720] }}
          transition={{ duration: 1 }}
        >
          <Coins className="h-6 w-6" />
        </motion.div>
        <span className="text-xl font-bold">+{amount} QVT</span>
      </motion.div>
    </motion.div>
  );
}