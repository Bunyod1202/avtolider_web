import { useState } from 'react';
import { Play, CheckCircle, Clock, TrendingUp } from 'lucide-react';

interface VideosSectionProps {
  hasSubscription: boolean;
}

const videos = [
  {
    id: 1,
    title: "Yo'l belgilari: To'liq ko'rsatma",
    description: "Barcha yo'l belgilarini o'rganamiz va ularning ahamiyatini tushuntiramiz",
    duration: "45:30",
    category: "Nazariya",
    watched: false,
    youtubeId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
  },
  {
    id: 2,
    title: "Xavfsiz haydash asoslari",
    description: "Xavfsiz haydash qoidalari va maslahatlar",
    duration: "32:15",
    category: "Xavfsizlik",
    watched: false,
    youtubeId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
  },
  {
    id: 3,
    title: "Avtomobil texnik ko'zdan kechirish",
    description: "Avtomobil qismlari va ularning texnik holati",
    duration: "28:45",
    category: "Texnika",
    watched: false,
    youtubeId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
  },
  {
    id: 4,
    title: "Yo'l harakati qoidalari amaliyoti",
    description: "Real vaziyatlarda qoidalarni qo'llash",
    duration: "38:20",
    category: "Amaliyot",
    watched: false,
    youtubeId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
  },
  {
    id: 5,
    title: "Birinchi tibbiy yordam",
    description: "YTH hodisalarida yordam ko'rsatish ko'nikmalari",
    duration: "25:10",
    category: "Tibbiy yordam",
    watched: false,
    youtubeId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
  },
  {
    id: 6,
    title: "Imtihonga tayyorgarlik",
    description: "Imtihon jarayoni va tayorgarlik maslahatlar",
    duration: "42:00",
    category: "Imtihon",
    watched: false,
    youtubeId: "dQw4w9WgXcQ", // Replace with real YouTube video ID
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
  }
];

const recommendedVideos = [
  {
    id: 7,
    title: "Qiyin vaziyatlardan chiqish yo'llari",
    reason: "Xavfsizlik bo'yicha bilimingizni mustahkamlash uchun",
    duration: "35:20",
    thumbnail: "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=400"
  },
  {
    id: 8,
    title: "Shahar sharoitida haydash",
    reason: "Amaliy ko'nikmalarni oshirish uchun",
    duration: "40:15",
    thumbnail: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400"
  }
];

export function VideosSection({ hasSubscription }: VideosSectionProps) {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(false);

  // Simulate watching completion
  const handleVideoComplete = () => {
    setShowRecommendations(true);
  };

  if (selectedVideo !== null) {
    const video = videos.find(v => v.id === selectedVideo);
    if (video) {
      return (
        <div className="max-w-5xl mx-auto">
          <button 
            onClick={() => setSelectedVideo(null)}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            ← Orqaga
          </button>

          {/* Video Player */}
          <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-3xl overflow-hidden mb-6">
            <div className="aspect-video bg-gradient-to-br from-secondary/50 to-secondary/30 flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  onClick={handleVideoComplete}
                  className="w-20 h-20 bg-gradient-to-r from-primary to-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl"
                >
                  <Play className="w-10 h-10 ml-1" />
                </button>
              </div>
              <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 rounded-full text-sm">
                {video.duration}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl mb-2">{video.title}</h2>
                  <p className="text-muted-foreground">{video.description}</p>
                </div>
                <span className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-full text-sm text-primary whitespace-nowrap">
                  {video.category}
                </span>
              </div>

              <button 
                onClick={handleVideoComplete}
                className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 text-white py-3 rounded-full transition-all"
              >
                Videoni ko'rilgan deb belgilash
              </button>
            </div>
          </div>

          {/* Recommendations */}
          {showRecommendations && (
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-primary" />
                <h3 className="text-xl">Sizga tavsiya etiladigan videolar</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {recommendedVideos.map((recVideo) => (
                  <div 
                    key={recVideo.id}
                    className="bg-card/50 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all cursor-pointer group"
                  >
                    <div className="aspect-video bg-gradient-to-br from-secondary/50 to-secondary/30 relative">
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-12 h-12 text-primary" />
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs">
                        {recVideo.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="mb-2 group-hover:text-primary transition-colors">{recVideo.title}</h4>
                      <p className="text-sm text-muted-foreground">{recVideo.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl mb-2">Video darsliklar</h2>
        <p className="text-muted-foreground">
          Professional o'qituvchilardan video darslar orqali o'rganing
        </p>
      </div>

      {/* Categories Filter */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {['Barchasi', 'Nazariya', 'Xavfsizlik', 'Texnika', 'Amaliyot', 'Tibbiy yordam', 'Imtihon'].map((cat) => (
          <button 
            key={cat}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              cat === 'Barchasi'
                ? 'bg-gradient-to-r from-primary to-red-600 text-white'
                : 'bg-card border border-white/10 hover:border-primary/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div 
            key={video.id}
            onClick={() => setSelectedVideo(video.id)}
            className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all cursor-pointer group"
          >
            {/* Thumbnail */}
            <div className="aspect-video bg-gradient-to-br from-secondary/50 to-secondary/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-red-600 rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 ml-1" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/70 rounded text-sm flex items-center gap-1">
                <Clock className="w-4 h-4 text-white" />
                <span className="text-white">{video.duration}</span>
              </div>
              {video.watched && (
                <div className="absolute top-3 right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-1 bg-primary/20 border border-primary/30 rounded text-xs text-primary">
                  {video.category}
                </span>
              </div>
              <h3 className="mb-2 group-hover:text-primary transition-colors line-clamp-1">
                {video.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Stats */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-2 text-primary">0 / {videos.length}</div>
          <div className="text-muted-foreground">Ko'rilgan videolar</div>
        </div>
        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-2 text-primary">0%</div>
          <div className="text-muted-foreground">Yakunlangan</div>
        </div>
        <div className="bg-gradient-to-br from-card/90 to-card/50 border border-white/10 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-2 text-primary">0h 0m</div>
          <div className="text-muted-foreground">Jami vaqt</div>
        </div>
      </div>
    </div>
  );
}