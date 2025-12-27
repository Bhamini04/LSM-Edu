import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const QuizResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { courseId } = useParams();
  const { answers, questions } = location.state || { answers: {}, questions: [] };

  // Calculate results
  const correctAnswers = questions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  const passed = percentage >= 70;

  const leaderboard = [
    { name: 'You', score: percentage },
    { name: 'Alex', score: 90 },
    { name: 'Sarah', score: 85 },
    { name: 'Mike', score: 80 },
  ].sort((a, b) => b.score - a.score);


  return (
    <>
      <Helmet>
        <title>Quiz Results - EduPro LMS</title>
        <meta name="description" content="View your quiz results and performance" />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl blur-2xl" />
          <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-3xl p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${
                passed
                  ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                  : 'bg-gradient-to-br from-red-500 to-pink-600'
              }`}
            >
              <Trophy className="w-16 h-16 text-white" />
            </motion.div>

            <h1 className="text-4xl font-bold text-foreground mb-4">
              {passed ? 'Congratulations! 🎉' : 'Keep Practicing! 💪'}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {passed
                ? "You've successfully passed the quiz!"
                : "Don't worry, you can retake the quiz anytime."}
            </p>

            {/* Score Circle */}
            <div className="relative w-48 h-48 mx-auto mb-8">
              <svg className="transform -rotate-90 w-48 h-48">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-slate-800"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeLinecap="round"
                  className={passed ? 'text-green-500' : 'text-red-500'}
                  initial={{ strokeDasharray: 553, strokeDashoffset: 553 }}
                  animate={{
                    strokeDashoffset: 553 - (553 * percentage) / 100,
                  }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-foreground">{percentage}%</span>
                <span className="text-muted-foreground text-sm">Score</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">{totalQuestions}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">{correctAnswers}</div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400">
                  {totalQuestions - correctAnswers}
                </div>
                <div className="text-sm text-muted-foreground">Wrong</div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Leaderboard */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
            <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Quiz Leaderboard</h3>
              <ul className="space-y-3">
                {leaderboard.map((player, index) => (
                  <li key={index} className={`flex items-center justify-between p-3 rounded-lg ${player.name === 'You' ? 'bg-blue-500/20' : 'bg-slate-800/50'}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-gray-400 w-6 text-center">{index + 1}</span>
                      <span className="text-white">{player.name}</span>
                    </div>
                    <span className="font-semibold text-blue-400">{player.score}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        {/* Detailed Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-foreground mb-4">Review Your Answers</h2>
          {questions.map((question, index) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
                <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCorrect
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <XCircle className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-foreground font-semibold mb-3">
                        Question {index + 1}: {question.question}
                      </h3>
                      <div className="space-y-2">
                        {question.options.map((option, optionIndex) => (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-lg ${
                              optionIndex === question.correctAnswer
                                ? 'bg-green-500/20 border border-green-500/50'
                                : optionIndex === userAnswer && !isCorrect
                                ? 'bg-red-500/20 border border-red-500/50'
                                : 'bg-secondary/30'
                            }`}
                          >
                            <span
                              className={
                                optionIndex === question.correctAnswer
                                  ? 'text-green-400'
                                  : optionIndex === userAnswer && !isCorrect
                                  ? 'text-red-400'
                                  : 'text-muted-foreground'
                              }
                            >
                              {option}
                              {optionIndex === question.correctAnswer && ' ✓ Correct Answer'}
                              {optionIndex === userAnswer && !isCorrect && ' ✗ Your Answer'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4 justify-center"
        >
          <Button
            onClick={() => navigate(`/student/courses/${courseId}`)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            Back to Course
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="border-purple-500/50 hover:bg-purple-500/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Retake Quiz
          </Button>
        </motion.div>
      </div>
    </>
  );
};

export default QuizResults;