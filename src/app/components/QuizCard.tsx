import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface QuizCardProps {
  question: string;
  options: string[];
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
  questionNumber: number;
  totalQuestions: number;
}

export function QuizCard({
  question,
  options,
  onAnswerSelect,
  selectedAnswer,
  questionNumber,
  totalQuestions,
}: QuizCardProps) {
  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Software Quiz</span>
          <span className="text-sm text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-lg">{question}</div>
        <div className="space-y-3">
          {options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === option ? "default" : "outline"}
              className="w-full justify-start text-left h-auto py-4 px-6"
              onClick={() => onAnswerSelect(option)}
            >
              <span className="mr-3 font-semibold">{String.fromCharCode(65 + index)}.</span>
              {option}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
