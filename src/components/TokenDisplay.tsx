import { motion } from "motion/react";
import { Coins } from "lucide-react";

interface TokenDisplayProps {
  tokens: number;
  showAnimation?: boolean;
}

export function TokenDisplay({ tokens, showAnimation = false }: TokenDisplayProps) {
  return (
    <motion.div
      className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-2 rounded-full shadow-lg"
      initial={{ scale: 1 }}
      animate={showAnimation ? { scale: [1, 1.2, 1] } : {}}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        animate={showAnimation ? { rotate: [0, 360] } : {}}
        transition={{ duration: 0.5 }}
      >
        <Coins className="h-5 w-5" />
      </motion.div>
      <span className="font-bold">{tokens} QVT</span>
    </motion.div>
  );
}
