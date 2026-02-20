import { useState } from 'react';
import { AdminGuard } from './AdminGuard';
import { ArticleList } from './ArticleList';
import { ArticleEditor } from './ArticleEditor';
import { VideoList } from './VideoList';
import { VideoEditor } from './VideoEditor';
import { Button } from './ui/button';
import { ArrowLeft, FileText, Plus, Video } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useAuth } from '../hooks/useAuth';
import type { Article, Video as VideoType } from '../backend';

type DashboardView = 'overview' | 'articles' | 'editor' | 'video-list' | 'video-editor';

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [view, setView] = useState<DashboardView>('overview');
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [editingVideo, setEditingVideo] = useState<VideoType | null>(null);
  const { userProfile } = useAuth();

  const handleCreateArticle = () => {
    setEditingArticle(null);
    setView('editor');
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticle(article);
    setView('editor');
  };

  const handleCreateVideo = () => {
    setEditingVideo(null);
    setView('video-editor');
  };

  const handleEditVideo = (video: VideoType) => {
    setEditingVideo(video);
    setView('video-editor');
  };

  const handleBackToArticleList = () => {
    setEditingArticle(null);
    setView('articles');
  };

  const handleBackToVideoList = () => {
    setEditingVideo(null);
    setView('video-list');
  };

  const handleBackToOverview = () => {
    setEditingArticle(null);
    setEditingVideo(null);
    setView('overview');
  };

  return (
    <AdminGuard>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button onClick={onBack} variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Button>
          <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          {userProfile && (
            <p className="text-muted-foreground mt-1">Welcome back, {userProfile.name}</p>
          )}
        </div>

        {view === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setView('articles')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Articles
                </CardTitle>
                <CardDescription>
                  Manage articles, create new content, and publish educational resources
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  Manage Articles
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setView('video-list')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  Videos
                </CardTitle>
                <CardDescription>
                  Manage educational videos, add YouTube content, and publish video resources
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  Manage Videos
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {view === 'articles' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <Button onClick={handleBackToOverview} variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
              <Button onClick={handleCreateArticle} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Article
              </Button>
            </div>
            <ArticleList onEdit={handleEditArticle} />
          </div>
        )}

        {view === 'editor' && (
          <div>
            <Button onClick={handleBackToArticleList} variant="ghost" className="gap-2 mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Articles
            </Button>
            <ArticleEditor article={editingArticle} onSuccess={handleBackToArticleList} />
          </div>
        )}

        {view === 'video-list' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <Button onClick={handleBackToOverview} variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
              <Button onClick={handleCreateVideo} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Video
              </Button>
            </div>
            <VideoList onEdit={handleEditVideo} />
          </div>
        )}

        {view === 'video-editor' && (
          <div>
            <Button onClick={handleBackToVideoList} variant="ghost" className="gap-2 mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Videos
            </Button>
            <VideoEditor video={editingVideo} onSuccess={handleBackToVideoList} />
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
