import { TrendingUp, Target, Award, Calendar, CheckCircle2, XCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

export function ResultsSection() {
  // Mock data - in real app this would come from localStorage or backend
  const stats = {
    totalTests: 12,
    averageScore: 78,
    bestScore: 95,
    testsThisWeek: 4
  };

  // Mock progress data for chart
  const progressData = [
    { test: 'Test 1', ball: 65, kun: '1-kun' },
    { test: 'Test 2', ball: 70, kun: '2-kun' },
    { test: 'Test 3', ball: 68, kun: '3-kun' },
    { test: 'Test 4', ball: 75, kun: '5-kun' },
    { test: 'Test 5', ball: 72, kun: '7-kun' },
    { test: 'Test 6', ball: 80, kun: '9-kun' },
    { test: 'Test 7', ball: 85, kun: '11-kun' },
    { test: 'Test 8', ball: 82, kun: '13-kun' },
    { test: 'Test 9', ball: 88, kun: '15-kun' },
    { test: 'Test 10', ball: 90, kun: '17-kun' },
    { test: 'Test 11', ball: 92, kun: '19-kun' },
    { test: 'Test 12', ball: 95, kun: '21-kun' },
  ];

  const recentTests = [
    {
      title: 'Yo\'l harakati qoidalari - 1',
      date: '4 Yanvar, 2026',
      score: 95,
      correct: 19,
      total: 20,
      topic: 'Yo\'l harakati qoidalari'
    },
    {
      title: 'Yo\'l belgilari va chiziqlar',
      date: '3 Yanvar, 2026',
      score: 90,
      correct: 18,
      total: 20,
      topic: 'Yo\'l belgilari'
    },
    {
      title: 'Xavfsizlik texnikasi',
      date: '2 Yanvar, 2026',
      score: 85,
      correct: 17,
      total: 20,
      topic: 'Xavfsizlik'
    },
    {
      title: 'Avtomobil tuzilishi',
      date: '1 Yanvar, 2026',
      score: 80,
      correct: 16,
      total: 20,
      topic: 'Texnika'
    },
    {
      title: 'Birinchi yordam',
      date: '31 Dekabr, 2025',
      score: 75,
      correct: 15,
      total: 20,
      topic: 'Tibbiyot'
    }
  ];

  // Mock data for topics performance
  const topicsPerformance = [
    { 
      topic: 'Yo\'l harakati qoidalari', 
      tests: 8, 
      avgScore: 87, 
      progress: 87,
      color: 'bg-green-500'
    },
    { 
      topic: 'Yo\'l belgilari va chiziqlar', 
      tests: 6, 
      avgScore: 82, 
      progress: 82,
      color: 'bg-blue-500'
    },
    { 
      topic: 'Xavfsizlik texnikasi', 
      tests: 5, 
      avgScore: 78, 
      progress: 78,
      color: 'bg-yellow-500'
    },
    { 
      topic: 'Avtomobil tuzilishi', 
      tests: 4, 
      avgScore: 75, 
      progress: 75,
      color: 'bg-purple-500'
    },
    { 
      topic: 'Birinchi yordam', 
      tests: 3, 
      avgScore: 70, 
      progress: 70,
      color: 'bg-orange-500'
    },
  ];

  return (
    <div className="px-2 sm:px-0">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl mb-2">Mening natijalarim</h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          O'z yutuqlaringiz va rivojlanishingizni kuzating
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-8 sm:mb-12">
        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl mb-1">{stats.totalTests}</div>
          <div className="text-xs sm:text-sm text-muted-foreground">Jami testlar</div>
        </div>

        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500/20 rounded-lg sm:rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl mb-1">{stats.averageScore}%</div>
          <div className="text-xs sm:text-sm text-muted-foreground">O'rtacha ball</div>
        </div>

        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500/20 rounded-lg sm:rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl mb-1">{stats.bestScore}%</div>
          <div className="text-xs sm:text-sm text-muted-foreground">Eng yaxshi</div>
        </div>

        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-lg sm:rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl mb-1">{stats.testsThisWeek}</div>
          <div className="text-xs sm:text-sm text-muted-foreground">Bu hafta</div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl mb-4 sm:mb-6">Rivojlanish grafigi</h3>
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="kun" 
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: '10px' }}
                interval={window.innerWidth < 640 ? 2 : 0}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: '10px' }}
                domain={[0, 100]}
                width={window.innerWidth < 640 ? 30 : 60}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(26, 26, 26, 0.95)', 
                  border: '1px solid rgba(139, 46, 46, 0.3)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="ball" 
                stroke="#8b2e2e" 
                strokeWidth={2}
                dot={{ fill: '#8b2e2e', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center text-xs sm:text-sm text-muted-foreground">
          Sizning rivojlanish trayektoriyangiz - har bir test natijalari
        </div>
      </div>

      {/* Recent Tests */}
      <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl mb-4 sm:mb-6">So'nggi testlar</h3>
        
        <div className="space-y-3 sm:space-y-4">
          {recentTests.map((test, index) => (
            <div 
              key={index}
              className="bg-secondary/30 border border-white/10 rounded-xl p-3 sm:p-4 hover:border-primary/30 transition-all group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                    <h4 className="text-sm sm:text-base group-hover:text-primary transition-colors">{test.title}</h4>
                    <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full w-fit">
                      {test.topic}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {test.date}
                  </p>
                </div>
                <div className="text-right sm:ml-4 flex sm:flex-col items-center sm:items-end gap-3 sm:gap-0">
                  <div className={`text-2xl sm:text-3xl mb-0 sm:mb-1 ${
                    test.score >= 85 ? 'text-green-500' : test.score >= 70 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {test.score}%
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground flex items-center justify-end gap-1">
                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                    {test.correct}/{test.total} to'g'ri
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance by Topic */}
      <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-8 mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl mb-4 sm:mb-6">Mavzular bo'yicha natijalar</h3>
        <div className="space-y-4 sm:space-y-6">
          {topicsPerformance.map((item, index) => (
            <div key={index}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${item.color}`}></div>
                  <h4 className="text-xs sm:text-sm">{item.topic}</h4>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground ml-5 sm:ml-0">
                  <span>{item.tests} ta test</span>
                  <span className={`text-base sm:text-lg ${
                    item.avgScore >= 85 ? 'text-green-500' : item.avgScore >= 70 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {item.avgScore}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-secondary/30 rounded-full h-2 sm:h-3 overflow-hidden">
                <div 
                  className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bar Chart for Topics */}
        <div className="mt-6 sm:mt-8 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topicsPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="topic" 
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: window.innerWidth < 640 ? '8px' : '10px' }}
                angle={-25}
                textAnchor="end"
                height={window.innerWidth < 640 ? 100 : 80}
                interval={0}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: '10px' }}
                domain={[0, 100]}
                width={window.innerWidth < 640 ? 30 : 60}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(26, 26, 26, 0.95)', 
                  border: '1px solid rgba(139, 46, 46, 0.3)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="avgScore" fill="#8b2e2e" radius={[8, 8, 0, 0]} name="O'rtacha ball %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl sm:rounded-3xl p-4 sm:p-8">
        <h3 className="text-lg sm:text-xl mb-4">Natijalarni yaxshilash maslahatlar</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Har kuni kamida 1 ta test yeching
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Noto'g'ri javoblarni qayta ko'rib chiqing
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Video darsliklarni tomosha qiling
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Zaif mavzularingizga e'tibor bering
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}