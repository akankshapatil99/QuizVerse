import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { X, Sparkles, Wallet, Trophy, BookOpen } from "lucide-react";

interface WelcomeGuideProps {
  onClose: () => void;
}

export function WelcomeGuide({ onClose }: WelcomeGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: Sparkles,
      title: "Welcome to Quizverse!",
      description: "The gamified learning platform where knowledge meets cryptocurrency.",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      icon: BookOpen,
      title: "Choose Your Subject",
      description: "Select from Science, Mathematics, Law, or Finance. Each subject has multiple quizzes to test your knowledge.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Trophy,
      title: "Earn QVT Tokens",
      description: "Get 10 QVT for every correct answer! Perfect scores earn a 100 QVT bonus.",
      gradient: "from-amber-500 to-yellow-500"
    },
    {
      icon: Wallet,
      title: "Connect Your Wallet",
      description: "Link your MetaMask wallet to receive tokens on-chain and track your earnings.",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-md"
        >
          <Card className="border-2">
            <CardHeader className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-4 top-4 h-8 w-8 p-0"
                onClick={handleSkip}
              >
                <X className="h-4 w-4" />
              </Button>
              
              <motion.div
                key={currentStep}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="flex justify-center mb-4"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${currentStepData.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
              </motion.div>

              <CardTitle className="text-center">{currentStepData.title}</CardTitle>
              <CardDescription className="text-center">
                {currentStepData.description}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex justify-center gap-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 rounded-full transition-all ${
                      index === currentStep
                        ? "w-8 bg-primary"
                        : "w-2 bg-muted"
                    }`}
                  />
                ))}
              </div>
            </CardContent>

            <CardFooter className="flex gap-2">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="flex-1"
                >
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                className="flex-1"
              >
                {currentStep === steps.length - 1 ? "Get Started" : "Next"}
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
