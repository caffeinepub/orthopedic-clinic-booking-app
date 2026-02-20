import { useGetVideo } from '../hooks/useVideos';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Calendar, User, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';

interface VideoDetailProps {
  videoId: bigint;
  onBack: () => void;
}

export function VideoDetail({ videoId, onBack }: VideoDetailProps) {
  const { data: video, isLoading, error } = useGetVideo(videoId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Button onClick={onBack} variant="ghost" className="gap-2 mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Resources
        </Button>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Video Not Found</AlertTitle>
          <AlertDescription>
            The video you're looking for could not be found or is no longer available.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const formatDate = (timestamp: bigint): string => {
    if (timestamp === 0n) return 'Draft';
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getYouTubeEmbedUrl = (url: string): string => {
    try {
      const urlObj = new URL(url);
      let videoId = '';
      
      if (urlObj.hostname.includes('youtube.com')) {
        videoId = urlObj.searchParams.get('v') || '';
      } else if (urlObj.hostname.includes('youtu.be')) {
        videoId = urlObj.pathname.slice(1);
      }
      
      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    } catch {
      return url;
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <Button onClick={onBack} variant="ghost" className="gap-2 mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Resources
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline">{video.category}</Badge>
          </div>
          <CardTitle className="text-3xl mb-4">{video.title}</CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-4 text-base">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {video.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {formatDate(video.publishDate)}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
            <iframe
              src={getYouTubeEmbedUrl(video.youtubeUrl)}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="prose prose-lg max-w-none">
            {video.description.split('\n').map((paragraph, index) => {
              if (!paragraph.trim()) return null;
              return (
                <p key={index} className="mb-4 text-foreground leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
