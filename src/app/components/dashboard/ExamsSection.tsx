import { useState } from 'react';
import { FileText, ChevronRight, Award, Lock } from 'lucide-react';
import { TestPage } from './TestPage';

interface ExamsSectionProps {
  hasSubscription: boolean;
}

const exams = [
  {
    id: 1,
    title: "Sinov imtihoni #1",
    description: "Barcha mavzulardan umumiy sinov",
    questionsCount: 30,
    duration: "30 daqiqa",
    difficulty: "O'rta",
    passed: false,
    score: null
  },
  {
    id: 2,
    title: "Sinov imtihoni #2",
    description: "Murakkab savollar to'plami",
    questionsCount: 30,
    duration: "30 daqiqa",
    difficulty: "Qiyin",
    passed: false,
    score: null
  },
  {
    id: 3,
    title: "Yakuniy imtihon",
    description: "Haqiqiy imtihonga tayyorgarlik",
    questionsCount: 30,
    duration: "30 daqiqa",
    difficulty: "Qiyin",
    passed: false,
    score: null
  }
];

export function ExamsSection({ hasSubscription }: ExamsSectionProps) {
  const [selectedExam, setSelectedExam] = useState<number | null>(null);

  if (selectedExam !== null) {
    const exam = exams.find(e => e.id === selectedExam);
    if (exam) {
      return (
        <TestPage 
          title={exam.title}
          type="exam"
          onBack={() => setSelectedExam(null)}
        />
      );
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl mb-2">Imtihonlar</h2>
        <p className="text-muted-foreground">
          Sinov imtihonlarini topshiring va haqiqiy imtihonga tayyorlaning
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map((exam) => (
          <div 
            key={exam.id}
            onClick={() => setSelectedExam(exam.id)}
            className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                exam.difficulty === 'Qiyin' 
                  ? 'bg-gradient-to-br from-red-500/20 to-red-500/10'
                  : 'bg-gradient-to-br from-primary/20 to-primary/10'
              }`}>
                <FileText className={`w-6 h-6 ${
                  exam.difficulty === 'Qiyin' ? 'text-red-500' : 'text-primary'
                }`} />
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
            
            <h3 className="text-lg mb-2 group-hover:text-primary transition-colors">
              {exam.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {exam.description}
            </p>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Savollar:</span>
                <span>{exam.questionsCount} ta</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Vaqt:</span>
                <span>{exam.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Qiyinlik:</span>
                <span className={exam.difficulty === 'Qiyin' ? 'text-red-500' : 'text-primary'}>
                  {exam.difficulty}
                </span>
              </div>
            </div>

            {exam.passed && exam.score !== null && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-green-500" />
                <span className="text-sm text-green-500">O'tilgan - {exam.score}%</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div className="mt-12 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-3xl p-8">
        <h3 className="text-2xl mb-4">Imtihon maslahatlar</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-muted-foreground">
              Imtihondan oldin barcha mavzularni takrorlang
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-muted-foreground">
              Vaqtni to'g'ri taqsimlang, har bir savolga taxminan 1 daqiqa
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-muted-foreground">
              Ishonchingiz komil bo'lmagan savollarga belgi qo'ying
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-muted-foreground">
              O'tish balli - 70%, ya'ni kamida 21 ta to'g'ri javob kerak
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
