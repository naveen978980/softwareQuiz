import { useState } from "react";
import { QuizCard } from "./components/QuizCard";
import { Results } from "./components/Results";
import { Button } from "./components/ui/button";
import { Progress } from "./components/ui/progress";

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

const quizQuestions: Question[] = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Which programming language is known as the 'language of the web'?",
    options: ["Python", "JavaScript", "Java", "C++"],
    correctAnswer: "JavaScript",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    correctAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which of the following is a version control system?",
    options: ["Git", "Node.js", "React", "MongoDB"],
    correctAnswer: "Git",
  },
  {
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Programming Interface",
      "Application Process Integration",
      "Automated Programming Interface",
    ],
    correctAnswer: "Application Programming Interface",
  },
  {
    question: "Which data structure uses LIFO (Last In First Out)?",
    options: ["Queue", "Stack", "Array", "Tree"],
    correctAnswer: "Stack",
  },
  {
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctAnswer: "O(log n)",
  },
  {
    question: "Which of these is NOT a programming paradigm?",
    options: [
      "Object-Oriented Programming",
      "Functional Programming",
      "Sequential Programming",
      "Procedural Programming",
    ],
    correctAnswer: "Sequential Programming",
  },
  {
    question: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "Simple Query Language",
      "Standard Query Language",
      "Sequential Query Language",
    ],
    correctAnswer: "Structured Query Language",
  },
  {
    question: "Which company developed the React JavaScript library?",
    options: ["Google", "Facebook (Meta)", "Microsoft", "Amazon"],
    correctAnswer: "Facebook (Meta)",
  },
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(
    new Array(quizQuestions.length).fill(false)
  );

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const newAnsweredQuestions = [...answeredQuestions];
    newAnsweredQuestions[currentQuestion] = true;
    setAnsweredQuestions(newAnsweredQuestions);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResults(false);
    setAnsweredQuestions(new Array(quizQuestions.length).fill(false));
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center p-6">
      {!showResults ? (
        <div className="w-full max-w-2xl space-y-6">
          <Progress value={progress} className="w-full" />
          
          <QuizCard
            question={quizQuestions[currentQuestion].question}
            options={quizQuestions[currentQuestion].options}
            onAnswerSelect={handleAnswerSelect}
            selectedAnswer={selectedAnswer}
            questionNumber={currentQuestion + 1}
            totalQuestions={quizQuestions.length}
          />

          <div className="flex justify-end">
            <Button
              onClick={handleNext}
              disabled={!selectedAnswer}
              size="lg"
              className="px-8"
            >
              {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "Show Results"}
            </Button>
          </div>
        </div>
      ) : (
        <Results
          score={score}
          totalQuestions={quizQuestions.length}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
