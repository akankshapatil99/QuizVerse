import { motion } from "motion/react";
import { Loader2 } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-violet-50 via-background to-cyan-50 dark:from-gray-900 dark:via-background dark:to-gray-900">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          <Loader2 className="h-12 w-12 text-violet-600 dark:text-violet-400" />
        </motion.div>
        <p className="mt-4 text-muted-foreground">Loading Quizverse...</p>
      </motion.div>
    </div>
  );
}
