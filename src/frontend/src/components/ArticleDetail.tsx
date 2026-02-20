import { useGetArticle } from '../hooks/useArticles';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Calendar, User, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';

interface ArticleDetailProps {
  articleId: bigint;
  onBack: () => void;
}

export function ArticleDetail({ articleId, onBack }: ArticleDetailProps) {
  const { data: article, isLoading, error } = useGetArticle(articleId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Button onClick={onBack} variant="ghost" className="gap-2 mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Articles
        </Button>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Article Not Found</AlertTitle>
          <AlertDescription>
            The article you're looking for could not be found or is no longer available.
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

  return (
    <div className="container mx-auto px-4 py-16">
      <Button onClick={onBack} variant="ghost" className="gap-2 mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Articles
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline">{article.category}</Badge>
          </div>
          <CardTitle className="text-3xl mb-4">{article.title}</CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-4 text-base">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {article.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {formatDate(article.publishDate)}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-lg max-w-none">
            {article.content.split('\n').map((paragraph, index) => {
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
