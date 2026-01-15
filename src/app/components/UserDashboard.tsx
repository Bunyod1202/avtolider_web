import { useState } from 'react';
import { BookOpen, Video, FileText, TrendingUp, User, LogOut, Crown } from 'lucide-react';
import { TopicsSection } from './dashboard/TopicsSection';
import { ExamsSection } from './dashboard/ExamsSection';
import { VideosSection } from './dashboard/VideosSection';
import { ResultsSection } from './dashboard/ResultsSection';
import { ProfileSection } from './dashboard/ProfileSection';
import { SubscriptionModal } from './SubscriptionModal';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../contexts/LanguageContext';

interface UserDashboardProps {
  user: {
    name: string;
    phone: string;
    email: string;
  };
  onLogout: () => void;
}

type TabType = 'topics' | 'exams' | 'videos' | 'results' | 'profile';

export function UserDashboard({ user, onLogout }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('results');
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [profileImage, setProfileImage] = useState<string>(() => {
    return localStorage.getItem(`profile_image_${user.phone}`) || '';
  });
  const { t } = useLanguage();

  const handleTabClick = (tab: TabType) => {
    // Check if subscription is needed for certain tabs
    if (['topics', 'exams', 'videos'].includes(tab) && !hasActiveSubscription) {
      setShowSubscriptionModal(true);
      return;
    }
    setActiveTab(tab);
  };

  const handleSubscriptionSuccess = () => {
    setHasActiveSubscription(true);
    setShowSubscriptionModal(false);
  };

  const tabs = [
    { id: 'topics' as TabType, icon: BookOpen, label: 'Mavzular', needsSubscription: true },
    { id: 'exams' as TabType, icon: FileText, label: 'Imtihonlar', needsSubscription: true },
    { id: 'videos' as TabType, icon: Video, label: 'Video darsliklar', needsSubscription: true },
    { id: 'results' as TabType, icon: TrendingUp, label: 'Mening natijalarim', needsSubscription: false },
    { id: 'profile' as TabType, icon: User, label: 'Profil', needsSubscription: false },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40 backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              {/* Profile Avatar */}
              <div className="flex-shrink-0">
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt={user.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-primary/30"
                  />
                ) : (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-red-600 flex items-center justify-center text-white text-base sm:text-xl">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl md:text-2xl truncate">Avtolider Dashboard</h1>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">Xush kelibsiz, {user.name}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
              {/* Subscription Status */}
              {hasActiveSubscription ? (
                <div className="hidden sm:flex px-3 md:px-4 py-1.5 md:py-2 bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-full text-xs md:text-sm items-center gap-1.5 md:gap-2">
                  <Crown className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                  <span className="text-primary whitespace-nowrap">{t.dashboard.premium}</span>
                </div>
              ) : (
                <button 
                  onClick={() => setShowSubscriptionModal(true)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-primary to-red-600 hover:from-primary/90 hover:to-red-600/90 rounded-full text-xs sm:text-sm transition-all text-white whitespace-nowrap"
                >
                  <span className="hidden sm:inline">{t.dashboard.subscribe}</span>
                  <span className="sm:hidden">{t.nav.register}</span>
                </button>
              )}
              
              <LanguageSelector />
              <ThemeToggle />
              
              <button 
                onClick={onLogout}
                className="p-1.5 sm:p-2 hover:bg-white/10 dark:hover:bg-white/10 hover:bg-black/10 rounded-full transition-colors"
                title={t.nav.logout}
              >
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-muted/30 border-b border-white/10">
        <div className="container mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex gap-1.5 sm:gap-2 overflow-x-auto py-3 sm:py-4 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl transition-all whitespace-nowrap text-xs sm:text-sm md:text-base ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-primary to-red-600 text-white shadow-lg shadow-primary/30'
                    : 'bg-card/50 hover:bg-card border border-white/10'
                }`}
              >
                <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.needsSubscription && !hasActiveSubscription && (
                  <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-6 md:py-8">
        {activeTab === 'topics' && <TopicsSection hasSubscription={hasActiveSubscription} />}
        {activeTab === 'exams' && <ExamsSection hasSubscription={hasActiveSubscription} />}
        {activeTab === 'videos' && <VideosSection hasSubscription={hasActiveSubscription} />}
        {activeTab === 'results' && <ResultsSection />}
        {activeTab === 'profile' && <ProfileSection user={user} />}
      </div>

      {/* Subscription Modal */}
      <SubscriptionModal 
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        onSuccess={handleSubscriptionSuccess}
      />
    </div>
  );
}