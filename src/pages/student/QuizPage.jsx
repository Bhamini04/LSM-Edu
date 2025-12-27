import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const QuizPage = () => {
  const { courseId, quizId } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  const quiz = {
    id: quizId,
    title: 'React Fundamentals Quiz',
    duration: 30,
    totalQuestions: 10,
    questions: [
      {
        id: 1,
        question: 'What is the purpose of useState hook in React?',
        type: 'multiple',
        options: [
          'To manage side effects',
          'To manage component state',
          'To create context',
          'To memo-ize values',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'React is a JavaScript library for building user interfaces.',
        type: 'boolean',
        options: ['True', 'False'],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'What does JSX stand for?',
        type: 'multiple',
        options: [
          'JavaScript XML',
          'JavaScript Extension',
          'Java Syntax Extension',
          'JavaScript XHTML',
        ],
        correctAnswer: 0,
      },
    ],
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    navigate(`/student/courses/${courseId}/quiz/${quizId}/results`, {
      state: { answers, questions: quiz.questions },
    });
  };

  const question = quiz.questions[currentQuestion];
  const selectedAnswer = answers[question.id];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <Helmet>
        <title>{quiz.title} - EduPro LMS</title>
        <meta name="description" content="Test your knowledge with this interactive quiz" />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Quiz Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl blur-xl" />
          <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">{quiz.title}</h1>
                <p className="text-muted-foreground">
                  Question {currentQuestion + 1} of {quiz.totalQuestions}
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-lg">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="text-foreground font-mono text-lg">{formatTime(timeLeft)}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / quiz.totalQuestions) * 100}%` }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
              />
            </div>
          </div>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
            <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">{question.question}</h2>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(question.id, index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      selectedAnswer === index
                        ? 'border-blue-500 bg-blue-500/20'
                        : 'border-purple-500/30 bg-secondary/30 hover:bg-secondary/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          selectedAnswer === index
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-muted-foreground'
                        }`}
                      >
                        {selectedAnswer === index && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className="text-foreground">{option}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-between"
        >
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="border-purple-500/50 hover:bg-purple-500/10"
          >
            Previous
          </Button>

          {currentQuestion < quiz.questions.length - 1 ? (
            <Button
              onClick={handleNext}
              disabled={selectedAnswer === undefined}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              Next Question
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== quiz.questions.length}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
            >
              Submit Quiz
            </Button>
          )}
        </motion.div>

        {/* Question Navigator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
          <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-4">Question Navigator</h3>
            <div className="grid grid-cols-10 gap-2">
              {quiz.questions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`aspect-square rounded-lg font-semibold transition-all ${
                    index === currentQuestion
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                      : answers[q.id] !== undefined
                      ? 'bg-green-500/30 text-green-400 border border-green-500/50'
                      : 'bg-slate-800/50 text-gray-400 hover:bg-slate-800'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default QuizPage;