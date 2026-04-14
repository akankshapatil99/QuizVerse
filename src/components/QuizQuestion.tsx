import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { TokenDisplay } from "./TokenDisplay";
import { TokenAnimation } from "./TokenAnimation";
import { Confetti } from "./Confetti";
import { useState } from "react";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { soundEffects } from "../utils/soundEffects";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  subject: string;
}

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  currentTokens: number;
  onAnswer: (isCorrect: boolean) => void;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  currentTokens,
  onAnswer,
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [showResult, setShowResult] = useState<boolean | null>(null);
  const [showTokenAnimation, setShowTokenAnimation] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswer) {
      const isCorrect = parseInt(selectedAnswer) === question.correctAnswer;
      setShowResult(isCorrect);
      
      // Play sound effect
      if (isCorrect) {
        soundEffects.playCorrect();
        setShowTokenAnimation(true);
        setShowConfetti(true);
        setTimeout(() => {
          setShowTokenAnimation(false);
          setShowConfetti(false);
        }, 1000);
      } else {
        soundEffects.playWrong();
      }
      
      setTimeout(() => {
        onAnswer(isCorrect);
        setSelectedAnswer("");
        setShowResult(null);
      }, 1500);
    }
  };

  const progress = ((questionNumber - 1) / totalQuestions) * 100;

  const getSubjectGradient = () => {
    switch (question.subject) {
      case "science":
        return "from-blue-500 to-cyan-500";
      case "maths":
        return "from-purple-500 to-pink-500";
      case "law":
        return "from-green-500 to-emerald-500";
      case "finance":
        return "from-orange-500 to-red-500";
      case "history":
        return "from-amber-600 to-yellow-500";
      case "geography":
        return "from-teal-500 to-emerald-600";
      case "computer-science":
        return "from-indigo-500 to-purple-600";
      case "psychology":
        return "from-rose-500 to-pink-600";
      case "language":
        return "from-red-500 to-orange-600";
      case "english":
        return "from-slate-600 to-gray-700";
      default:
        return "from-violet-500 to-purple-500";
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <TokenAnimation show={showTokenAnimation} amount={10} />
      <Confetti show={showConfetti} />
      
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-between items-center mb-4">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <p className="text-sm text-muted-foreground capitalize">
              {question.subject} Quiz
            </p>
          </motion.div>
          <TokenDisplay tokens={currentTokens} />
        </div>

        <Card className="border-2 border-violet-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <div className={`h-2 bg-gradient-to-r ${getSubjectGradient()}`} />
          <CardHeader>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="text-muted-foreground">
                  Question {questionNumber} of {totalQuestions}
                </p>
                <p className="text-muted-foreground">{Math.round(progress)}%</p>
              </div>
              <Progress value={progress} />
            </div>
            <CardTitle className="mt-4">{question.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
              <div className="space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index.toString();
                  const isCorrectAnswer = index === question.correctAnswer;
                  const showCorrect = showResult !== null && isCorrectAnswer;
                  const showIncorrect = showResult === false && isSelected;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={showResult === null ? { scale: 1.02 } : {}}
                    >
                      <div
                        className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          showResult === null
                            ? "hover:bg-accent hover:border-primary"
                            : ""
                        } ${
                          showCorrect
                            ? "bg-green-50 dark:bg-green-950/30 border-green-500"
                            : ""
                        } ${
                          showIncorrect
                            ? "bg-red-50 dark:bg-red-950/30 border-red-500"
                            : ""
                        } ${
                          isSelected && showResult === null ? "border-primary" : ""
                        }`}
                        onClick={() => showResult === null && setSelectedAnswer(index.toString())}
                      >
                        <RadioGroupItem 
                          value={index.toString()} 
                          id={`option-${index}`}
                          disabled={showResult !== null}
                        />
                        <Label
                          htmlFor={`option-${index}`}
                          className="flex-1 cursor-pointer"
                        >
                          {option}
                        </Label>
                        {showCorrect && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-green-600 dark:text-green-400"
                          >
                            <Check className="h-5 w-5" />
                          </motion.div>
                        )}
                        {showIncorrect && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-red-600 dark:text-red-400"
                          >
                            <X className="h-5 w-5" />
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </RadioGroup>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button
              onClick={handleSubmit}
              disabled={!selectedAnswer || showResult !== null}
              className="w-full"
              size="lg"
            >
              {questionNumber === totalQuestions ? "Finish Quiz" : "Submit Answer"}
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Correct answer = +10 QVT
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}