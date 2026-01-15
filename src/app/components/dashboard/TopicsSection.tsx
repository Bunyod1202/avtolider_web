import { useState } from 'react';
import { BookOpen, ChevronRight, Play } from 'lucide-react';
import { TestPage } from './TestPage';

interface TopicsSectionProps {
  hasSubscription: boolean;
}

const topics = [
  {
    id: 1,
    title: "Yo'l harakati qoidalari asoslari",
    description: "Yo'l belgilari, yo'l chiziqlari va ularning ma'nolari",
    questionsCount: 30,
    progress: 0
  },
  {
    id: 2,
    title: "Yo'l belgishlari va ularning turlari",
    description: "Ogohlantiruvchi, taqiqlovchi va buyruq belgilar",
    questionsCount: 25,
    progress: 0
  },
  {
    id: 3,
    title: "Xavfsizlik choralari",
    description: "Xavfsiz haydash qoidalari va favqulodda vaziyatlar",
    questionsCount: 20,
    progress: 0
  },
  {
    id: 4,
    title: "Yo'l harakati qonunchiligi",
    description: "Haydovchi va yo'lovchilarning huquq va majburiyatlari",
    questionsCount: 35,
    progress: 0
  },
  {
    id: 5,
    title: "Transport vositalarining texnik holati",
    description: "Avtomobil qismlari va ularning nazorati",
    questionsCount: 15,
    progress: 0
  },
  {
    id: 6,
    title: "Birinchi tibbiy yordam",
    description: "YTH hodisalarida yordam ko'rsatish",
    questionsCount: 20,
    progress: 0
  }
];

export function TopicsSection({ hasSubscription }: TopicsSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);

  if (selectedTopic !== null) {
    const topic = topics.find(t => t.id === selectedTopic);
    if (topic) {
      return (
        <TestPage 
          title={topic.title}
          type="topic"
          topicId={topic.id}
          onBack={() => setSelectedTopic(null)}
        />
      );
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl mb-2">Mavzular</h2>
        <p className="text-muted-foreground">
          Har bir mavzu bo'yicha testlarni yeching va bilimingizni oshiring
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <div 
            key={topic.id}
            onClick={() => setSelectedTopic(topic.id)}
            className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
            
            <h3 className="text-lg mb-2 group-hover:text-primary transition-colors">
              {topic.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {topic.description}
            </p>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{topic.questionsCount} ta savol</span>
              {topic.progress > 0 && (
                <span className="text-primary">{topic.progress}% bajarilgan</span>
              )}
            </div>

            {/* Progress bar */}
            {topic.progress > 0 && (
              <div className="mt-4 bg-secondary/50 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-primary to-red-600 h-full transition-all"
                  style={{ width: `${topic.progress}%` }}
                ></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
