import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Courses } from './components/Courses';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { UserDashboard } from './components/UserDashboard';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { CourseDetailPage } from './components/CourseDetailPage';
import { LanguageProvider } from './contexts/LanguageContext';

export default function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<{ name: string; phone: string; email: string } | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms' | 'course-detail'>('home');

  const handleAuthSuccess = (userData: { name: string; phone: string; email: string }) => {
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <LanguageProvider>
      {user ? (
        <UserDashboard user={user} onLogout={handleLogout} />
      ) : currentPage === 'privacy' ? (
        <PrivacyPolicy onClose={() => setCurrentPage('home')} />
      ) : currentPage === 'terms' ? (
        <TermsOfService onClose={() => setCurrentPage('home')} />
      ) : currentPage === 'course-detail' ? (
        <CourseDetailPage onClose={() => setCurrentPage('home')} />
      ) : (
        <div className="min-h-screen bg-background text-foreground">
          <Header onRegisterClick={() => setShowAuthModal(true)} />
          <main>
            <Hero onCourseClick={() => setCurrentPage('course-detail')} />
            <About />
            <Courses onCourseClick={() => setCurrentPage('course-detail')} />
            <Contact />
          </main>
          <Footer 
            onPrivacyClick={() => setCurrentPage('privacy')}
            onTermsClick={() => setCurrentPage('terms')}
          />
          
          <AuthModal 
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
            onSuccess={handleAuthSuccess}
          />
        </div>
      )}
    </LanguageProvider>
  );
}