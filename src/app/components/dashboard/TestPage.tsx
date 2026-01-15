import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock, CheckCircle } from 'lucide-react';

interface TestPageProps {
  title: string;
  type: 'topic' | 'exam';
  onBack: () => void;
}

// Sample questions - Replace with real data
const questions = [
  {
    id: 1,
    question: "Yo'l belgilarining asosiy maqsadi nima?",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop",
    options: [
      "Haydovchilarni yo'l sharoitlari haqida xabardor qilish",
      "Yo'lni bezash",
      "Yo'l boshqaruvi xodimlarini ishga joylashtirish",
      "Piyodalarni yo'ldan haydash"
    ],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Qizil svetofor signali nimani anglatadi?",
    image: "https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?w=400&h=300&fit=crop",
    options: [
      "Ehtiyotkorlik bilan harakat qiling",
      "To'xtang",
      "Harakatni davom ettiring",
      "Tezlikni oshiring"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Avtomobilning tormoz yo'li nimaga bog'liq?",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop",
    options: [
      "Faqat tezlikka",
      "Faqat ob-havo sharoitiga",
      "Tezlik, yo'l qoplami va tormoz tizimi holatiga",
      "Haydovchining tajribasiga"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "YTH sodir bo'lganda birinchi navbatda nima qilish kerak?",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&h=300&fit=crop",
    options: [
      "Politsiyaga xabar berish",
      "Jabrlanuvchilarga yordam berish",
      "Voqea joyidan ketish",
      "Suratga olish"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Shahar ichida maksimal tezlik qancha?",
    image: "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=400&h=300&fit=crop",
    options: [
      "40 km/soat",
      "60 km/soat",
      "80 km/soat",
      "100 km/soat"
    ],
    correctAnswer: 1
  },
];

export function TestPage({ title, type, onBack }: TestPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Timer
  useEffect(() => {
    if (showResults) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showResults]);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    // Calculate score
    let correctCount = 0;
    answers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setShowResults(true);
    setIsSubmitted(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 80;

    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-3xl p-8 text-center">
          <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
            passed 
              ? 'bg-gradient-to-br from-green-500/20 to-green-500/10'
              : 'bg-gradient-to-br from-red-500/20 to-red-500/10'
          }`}>
            {passed ? (
              <CheckCircle className="w-12 h-12 text-green-500" />
            ) : (
              <span className="text-4xl">❌</span>
            )}
          </div>

          <h2 className="text-3xl mb-4">
            {passed ? 'Tabriklaymiz!' : 'Afsuski...'}
          </h2>
          
          <div className="mb-8">
            <div className="text-6xl mb-2 text-primary">{percentage}%</div>
            <p className="text-muted-foreground">
              {score} / {questions.length} to'g'ri javob
            </p>
          </div>

          <p className="text-lg mb-8 text-muted-foreground">
            {passed 
              ? 'Siz testni muvaffaqiyatli topshirdingiz!'
              : 'Testni qayta topshirib ko\'ring. Minimal ball: 80%'}
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={onBack}
              className="px-6 py-3 bg-muted hover:bg-muted/80 rounded-full transition-all"
            >
              Ortga qaytish
            </button>
            <button
              onClick={() => {
                setCurrentQuestion(0);
                setAnswers(new Array(questions.length).fill(null));
                setTimeLeft(30 * 60);
                setShowResults(false);
                setScore(0);
                setIsSubmitted(false);
              }}
              className="px-6 py-3 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white rounded-full transition-all"
            >
              Qayta topshirish
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Orqaga
      </button>

      {/* Header - Question counter on left, Timer on right */}
      <div className="bg-gradient-to-r from-primary/10 to-red-600/10 border border-primary/20 rounded-2xl p-4 sm:p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl mb-1">{title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Savol {currentQuestion + 1} / {questions.length}
            </p>
          </div>
          
          {/* Timer */}
          <div className="flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-card border border-border rounded-full">
            <Clock className={`w-5 h-5 ${timeLeft < 300 ? 'text-red-500' : 'text-primary'}`} />
            <span className={`text-lg sm:text-2xl tabular-nums ${timeLeft < 300 ? 'text-red-500' : 'text-foreground'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </div>

      {/* Main Test Layout - Desktop: Left (Image), Right (Question + Answers) */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Left - Question Image */}
        <div className="order-2 lg:order-1">
          <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl overflow-hidden h-full">
            {question.image ? (
              <img 
                src={question.image} 
                alt="Savol rasmi"
                className="w-full h-full object-cover min-h-[300px] lg:min-h-[400px]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center min-h-[300px] lg:min-h-[400px] bg-muted">
                <p className="text-muted-foreground">Rasm mavjud emas</p>
              </div>
            )}
          </div>
        </div>

        {/* Right - Question and Answers */}
        <div className="order-1 lg:order-2 space-y-6">
          {/* Question Text */}
          <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl sm:text-2xl">{question.question}</h3>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = answers[currentQuestion] === index;
              const isCorrectAnswer = index === question.correctAnswer;
              const isWrongAnswer = isSubmitted && isSelected && !isCorrectAnswer;
              const shouldShowCorrect = isSubmitted && isCorrectAnswer;
              
              return (
                <button
                  key={index}
                  onClick={() => !isSubmitted && handleAnswer(index)}
                  disabled={isSubmitted}
                  className={`w-full p-4 sm:p-5 rounded-2xl border-2 text-left transition-all ${
                    shouldShowCorrect
                      ? 'bg-gradient-to-r from-green-500/30 to-green-600/20 border-green-500 text-foreground shadow-lg scale-[1.02]'
                      : isWrongAnswer
                      ? 'bg-gradient-to-r from-red-500/30 to-red-600/20 border-red-500 text-foreground shadow-lg scale-[1.02]'
                      : isSelected
                      ? 'bg-gradient-to-r from-primary/30 to-red-600/30 border-primary text-foreground shadow-lg scale-[1.02]'
                      : 'bg-card/50 border-border hover:border-primary/50 hover:bg-primary/5 hover:scale-[1.01] focus:border-primary/70 focus:bg-primary/10 focus:scale-[1.02]'
                  } ${isSubmitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm sm:text-base ${
                      shouldShowCorrect
                        ? 'bg-green-500 text-white'
                        : isWrongAnswer
                        ? 'bg-red-500 text-white'
                        : isSelected
                        ? 'bg-primary text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-sm sm:text-base">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Buttons - Bottom */}
      <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-muted hover:bg-muted/80 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Orqaga</span>
          </button>

          {/* Question Navigator - No scroll, fixed width buttons */}
          <div className="flex gap-2 flex-wrap justify-center max-w-md">
            {questions.map((q, index) => {
              const isAnswered = answers[index] !== null;
              const isCorrect = isSubmitted && answers[index] === q.correctAnswer;
              const isWrong = isSubmitted && answers[index] !== null && answers[index] !== q.correctAnswer;
              
              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex-shrink-0 transition-all ${
                    isCorrect
                      ? 'bg-green-500 text-white border border-green-600'
                      : isWrong
                      ? 'bg-red-500 text-white border border-red-600'
                      : currentQuestion === index
                      ? 'bg-gradient-to-r from-primary to-red-600 text-white scale-110 shadow-lg border-2 border-primary'
                      : isAnswered
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-muted text-muted-foreground border border-border'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleFinish}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white rounded-full transition-all flex items-center gap-2"
            >
              <span className="hidden sm:inline">Yakunlash</span>
              <span className="sm:hidden">✓</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white rounded-full transition-all flex items-center gap-2"
            >
              <span className="hidden sm:inline">Keyingi</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}