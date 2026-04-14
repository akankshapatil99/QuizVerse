import { motion } from "motion/react";
import { Badge } from "./ui/badge";
import { LucideIcon } from "lucide-react";
import { useEffect } from "react";
import { soundEffects } from "../utils/soundEffects";

interface AchievementBadgeProps {
  icon: LucideIcon;
  label: string;
  gradient: string;
  delay?: number;
}

export function AchievementBadge({ 
  icon: Icon, 
  label, 
  gradient,
  delay = 0 
}: AchievementBadgeProps) {
  useEffect(() => {
    // Play achievement sound after the animation delay
    const timer = setTimeout(() => {
      soundEffects.playLevelUp();
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        delay, 
        type: "spring",
        stiffness: 200,
        damping: 10
      }}
      whileHover={{ scale: 1.1, rotate: 5 }}
    >
      <Badge 
        variant="secondary" 
        className={`${gradient} border-0 text-white shadow-lg px-3 py-1.5 gap-1.5`}
      >
        <Icon className="h-3.5 w-3.5" />
        {label}
      </Badge>
    </motion.div>
  );
}