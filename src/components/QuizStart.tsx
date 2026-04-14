import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Brain } from "lucide-react";

interface QuizStartProps {
  onStart: () => void;
}

export function QuizStart({ onStart }: QuizStartProps) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-primary p-4">
              <Brain className="h-12 w-12 text-primary-foreground" />
            </div>
          </div>
          <CardTitle>Welcome to the Quiz Challenge</CardTitle>
          <CardDescription>
            Test your knowledge with 10 exciting questions. Can you get them all right?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-muted-foreground">Questions</p>
              <p>10</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-muted-foreground">Duration</p>
              <p>~5 min</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-muted-foreground">Points</p>
              <p>100</p>
            </div>
          </div>
          <Button onClick={onStart} className="w-full" size="lg">
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
