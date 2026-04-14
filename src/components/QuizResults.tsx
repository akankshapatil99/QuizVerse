import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Trophy, RotateCcw, Award, Target, Coins, Home } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { soundEffects } from "../utils/soundEffects";

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  tokensEarned: number;
  totalTokens: number;
  onRestart: () => void;
  onHome: () => void;
}

export function QuizResults({ 
  score, 
  totalQuestions, 
  tokensEarned,
  totalTokens,
  onRestart,
  onHome 
}: QuizResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const isPerfect = percentage === 100;
  const bonusTokens = isPerfect ? 100 : 0;
  const totalEarned = tokensEarned + bonusTokens;

  // Play celebration sound on mount
  useEffect(() => {
    if (isPerfect) {
      soundEffects.playCelebration();
    } else if (percentage >= 80) {
      soundEffects.playAchievement();
    }
  }, [isPerfect, percentage]);
  
  const getPerformanceMessage = () => {
    if (percentage === 100) return "Perfect Score! 🎉";
    if (percentage >= 80) return "Excellent Work!";
    if (percentage >= 60) return "Good Job!";
    if (percentage >= 40) return "Not Bad!";
    return "Keep Practicing!";
  };

  const getPerformanceColor = () => {
    if (percentage >= 80) return "text-green-600 dark:text-green-400";
    if (percentage >= 60) return "text-blue-600 dark:text-blue-400";
    if (percentage >= 40) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-violet-50 via-background to-cyan-50 dark:from-gray-900 dark:via-background dark:to-gray-900">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border-2">
          <CardHeader className="text-center">
            <motion.div
              className="flex justify-center mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <div className={`rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 p-4 shadow-lg`}>
                <Trophy className="h-12 w-12 text-white" />
              </div>
            </motion.div>
            <CardTitle>{getPerformanceMessage()}</CardTitle>
            <CardDescription>You've completed the quiz</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Token Rewards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center p-6 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 rounded-xl border-2 border-amber-200 dark:border-amber-800"
            >
              <div className="flex justify-center mb-3">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Coins className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                </motion.div>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Tokens Earned This Quiz</p>
              <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                +{totalEarned} QVT
              </p>
              {isPerfect && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-sm text-green-600 dark:text-green-400 mt-2"
                >
                  🎊 Perfect Score Bonus: +100 QVT!
                </motion.p>
              )}
              <p className="text-sm text-muted-foreground mt-2">
                New Balance: <span className="font-bold">{totalTokens} QVT</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                💡 Connect your MetaMask wallet to receive tokens on-chain
              </p>
            </motion.div>

            {/* Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center p-6 bg-muted rounded-lg"
            >
              <p className="text-muted-foreground mb-2">Your Score</p>
              <p className={`text-3xl ${getPerformanceColor()}`}>
                {score} / {totalQuestions}
              </p>
              <p className={`text-xl ${getPerformanceColor()}`}>
                {percentage}%
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="p-4 border rounded-lg text-center">
                <div className="flex justify-center mb-2">
                  <Award className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-muted-foreground">Correct</p>
                <p>{score}</p>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <div className="flex justify-center mb-2">
                  <Target className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <p className="text-muted-foreground">Incorrect</p>
                <p>{totalQuestions - score}</p>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="space-y-2"
            >
              <Button onClick={onRestart} variant="default" className="w-full" size="lg">
                <RotateCcw className="mr-2 h-4 w-4" />
                Try This Quiz Again
              </Button>
              <Button onClick={onHome} variant="outline" className="w-full" size="lg">
                <Home className="mr-2 h-4 w-4" />
                Choose Another Quiz
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}