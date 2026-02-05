import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { CheckCircle2, XCircle } from "lucide-react";

interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export function Results({ score, totalQuestions, onRestart }: ResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const passed = percentage >= 70;

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-center">Quiz Complete!</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-4">
          {passed ? (
            <CheckCircle2 className="w-20 h-20 text-green-500" />
          ) : (
            <XCircle className="w-20 h-20 text-red-500" />
          )}
          
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold">
              {score} / {totalQuestions}
            </div>
            <div className="text-2xl text-muted-foreground">
              {percentage}% Score
            </div>
            <div className="text-lg">
              {passed ? (
                <span className="text-green-600">Great job! You passed! 🎉</span>
              ) : (
                <span className="text-red-600">Keep practicing! 💪</span>
              )}
            </div>
          </div>

          <div className="w-full bg-secondary rounded-full h-4 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                passed ? "bg-green-500" : "bg-red-500"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <Button onClick={onRestart} className="w-full" size="lg">
          Try Again
        </Button>
      </CardContent>
    </Card>
  );
}
