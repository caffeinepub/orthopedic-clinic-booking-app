import { useGetPublishedArticles } from '../hooks/useArticles';
import { useGetPublishedVideos } from '../hooks/useVideos';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BookOpen, Loader2, Video } from 'lucide-react';
import type { Article, Video as VideoType } from '../backend';

interface EducationalContentProps {
  onViewArticle: (articleId: bigint) => void;
  onViewVideo: (videoId: bigint) => void;
}

export function EducationalContent({ onViewArticle, onViewVideo }: EducationalContentProps) {
  const { data: articles, isLoading: articlesLoading } = useGetPublishedArticles();
  const { data: videos, isLoading: videosLoading } = useGetPublishedVideos();

  const isLoading = articlesLoading || videosLoading;

  if (isLoading) {
    return (
      <section id="educational-section" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  const hasArticles = articles && articles.length > 0;
  const hasVideos = videos && videos.length > 0;

  if (!hasArticles && !hasVideos) {
    return null;
  }

  const getExcerpt = (content: string, maxLength: number = 150): string => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength).trim() + '...';
  };

  return (
    <section id="educational-section" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Educational Resources</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Learn more about orthopedic procedures, recovery tips, and joint health
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hasArticles && articles.map((article: Article) => (
            <Card
              key={article.id.toString()}
              className="cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02]"
              onClick={() => onViewArticle(article.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <Badge variant="outline" className="text-xs">
                    {article.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{article.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  By {article.author}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {getExcerpt(article.content)}
                </p>
                <p className="text-sm text-primary font-medium mt-4">Read more →</p>
              </CardContent>
            </Card>
          ))}

          {hasVideos && videos.map((video: VideoType) => (
            <Card
              key={video.id.toString()}
              className="cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02]"
              onClick={() => onViewVideo(video.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Video className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <Badge variant="outline" className="text-xs">
                    {video.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{video.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  By {video.author}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {getExcerpt(video.description)}
                </p>
                <p className="text-sm text-primary font-medium mt-4">Watch video →</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
