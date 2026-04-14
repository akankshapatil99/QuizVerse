import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp, Target, Zap, Award } from "lucide-react";

interface QuizStatsProps {
  totalQuizzesTaken: number;
  averageScore: number;
  totalTokensEarned: number;
  perfectQuizzes: number;
}

export function QuizStats({ 
  totalQuizzesTaken, 
  averageScore, 
  totalTokensEarned,
  perfectQuizzes 
}: QuizStatsProps) {
  const stats = [
    {
      icon: Target,
      label: "Quizzes Taken",
      value: totalQuizzesTaken,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      icon: TrendingUp,
      label: "Average Score",
      value: `${averageScore}%`,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30"
    },
    {
      icon: Zap,
      label: "Total Tokens",
      value: totalTokensEarned,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-100 dark:bg-amber-900/30"
    },
    {
      icon: Award,
      label: "Perfect Scores",
      value: perfectQuizzes,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
