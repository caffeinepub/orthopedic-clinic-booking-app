import { useState } from 'react';
import { Layout } from './components/Layout';
import { HeroSection } from './components/HeroSection';
import { DoctorProfile } from './components/DoctorProfile';
import { Specializations } from './components/Specializations';
import { ContactInfo } from './components/ContactInfo';
import { EducationalContent } from './components/EducationalContent';
import { ArticleDetail } from './components/ArticleDetail';
import { VideoDetail } from './components/VideoDetail';
import { AdminDashboard } from './components/AdminDashboard';

type ViewMode = 'home' | 'article-detail' | 'video-detail' | 'admin';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<bigint | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<bigint | null>(null);

  const handleBookNow = () => {
    // Scroll to contact section for phone booking
    setTimeout(() => {
      document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleViewArticle = (articleId: bigint) => {
    setSelectedArticleId(articleId);
    setViewMode('article-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewVideo = (videoId: bigint) => {
    setSelectedVideoId(videoId);
    setViewMode('video-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToResources = () => {
    setSelectedArticleId(null);
    setSelectedVideoId(null);
    setViewMode('home');
    setTimeout(() => {
      document.getElementById('educational-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleShowAdmin = () => {
    setViewMode('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setViewMode('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout onAdminClick={handleShowAdmin}>
      {viewMode === 'home' && (
        <>
          <HeroSection onBookNow={handleBookNow} />
          <DoctorProfile />
          <Specializations />
          <EducationalContent onViewArticle={handleViewArticle} onViewVideo={handleViewVideo} />
          <ContactInfo />
        </>
      )}

      {viewMode === 'article-detail' && selectedArticleId !== null && (
        <ArticleDetail articleId={selectedArticleId} onBack={handleBackToResources} />
      )}

      {viewMode === 'video-detail' && selectedVideoId !== null && (
        <VideoDetail videoId={selectedVideoId} onBack={handleBackToResources} />
      )}

      {viewMode === 'admin' && (
        <AdminDashboard onBack={handleBackToHome} />
      )}
    </Layout>
  );
}

export default App;
