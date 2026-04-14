import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, BookOpen, Trophy } from "lucide-react";
import { Quiz } from "../data/quizData";

interface QuizSelectionProps {
  subject: string;
  quizzes: Quiz[];
  onSelectQuiz: (quizId: number) => void;
  onBack: () => void;
}

export function QuizSelection({ subject, quizzes, onSelectQuiz, onBack }: QuizSelectionProps) {
  const getSubjectGradient = () => {
    switch (subject) {
      case "science":
        return "from-blue-500 to-cyan-500";
      case "maths":
        return "from-purple-500 to-pink-500";
      case "law":
        return "from-green-500 to-emerald-500";
      case "finance":
        return "from-orange-500 to-red-500";
      default:
        return "from-violet-500 to-purple-500";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-400 border border-green-500/30";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
      case "Hard":
        return "bg-red-500/20 text-red-400 border border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border border-gray-500/30";
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="flex items-center gap-4 mb-2">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getSubjectGradient()} flex items-center justify-center shadow-lg`}>
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="capitalize">{subject} Quizzes</h1>
              <p className="text-muted-foreground">Choose a quiz to test your knowledge</p>
            </div>
          </div>
        </motion.div>

        {/* Quiz Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz, index) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="h-full border-2 border-violet-200 hover:border-violet-400 bg-white/80 backdrop-blur-sm transition-all cursor-pointer group shadow-sm" onClick={() => onSelectQuiz(quiz.id)}>
                <div className={`h-2 bg-gradient-to-r ${getSubjectGradient()}`} />
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={getDifficultyColor(quiz.difficulty)}>
                      {quiz.difficulty}
                    </Badge>
                    <span className="text-sm text-muted-foreground">Quiz #{quiz.id}</span>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {quiz.title}
                  </CardTitle>
                  <CardDescription>
                    {quiz.questions.length} challenging questions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-amber-400" />
                      <span className="text-amber-400 font-medium">
                        +{quiz.questions.length * 10} QVT
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      +{quiz.questions.length === 10 ? "100" : Math.round(quiz.questions.length * 10)} bonus
                    </span>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground">
            💡 Tip: Complete all quizzes to become a {subject} expert and maximize your QVT earnings!
          </p>
        </motion.div>
      </div>
    </div>
  );
}