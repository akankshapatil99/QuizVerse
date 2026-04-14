import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { LucideIcon } from "lucide-react";
import { soundEffects } from "../utils/soundEffects";

interface SubjectCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  onClick: () => void;
  delay?: number;
}

export function SubjectCard({ 
  title, 
  description, 
  icon: Icon, 
  gradient, 
  onClick,
  delay = 0 
}: SubjectCardProps) {
  const handleClick = () => {
    soundEffects.playClick();
    onClick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      onHoverStart={() => soundEffects.playHover()}
    >
      <Card 
        className="cursor-pointer overflow-hidden border-2 hover:border-primary transition-all group"
        onClick={handleClick}
      >
        <div className={`h-2 ${gradient}`} />
        <CardHeader>
          <motion.div 
            className="mb-2"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
          </motion.div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">5 Quizzes Available</span>
            <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
              Start Learning
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}