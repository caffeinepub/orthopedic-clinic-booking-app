import { useState, useEffect } from 'react';
import { useCreateArticle, useUpdateArticle } from '../hooks/useArticles';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import type { Article } from '../backend';
import { useAuth } from '../hooks/useAuth';

interface ArticleEditorProps {
  article: Article | null;
  onSuccess: () => void;
}

const CATEGORIES = [
  'Joint Replacement',
  'Arthroscopy',
  'Sports Medicine',
  'Trauma Care',
  'Post-Surgery Care',
  'General Orthopedics',
];

export function ArticleEditor({ article, onSuccess }: ArticleEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const { userProfile } = useAuth();

  const createMutation = useCreateArticle();
  const updateMutation = useUpdateArticle();

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setContent(article.content);
      setCategory(article.category);
    } else {
      setTitle('');
      setContent('');
      setCategory('');
    }
  }, [article]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !category) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!userProfile) {
      toast.error('User profile not found');
      return;
    }

    try {
      if (article) {
        await updateMutation.mutateAsync({
          id: article.id,
          title: title.trim(),
          content: content.trim(),
          author: userProfile.name,
          category,
        });
        toast.success('Article updated successfully');
      } else {
        await createMutation.mutateAsync({
          title: title.trim(),
          content: content.trim(),
          author: userProfile.name,
          category,
        });
        toast.success('Article created successfully');
      }
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save article');
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{article ? 'Edit Article' : 'Create New Article'}</CardTitle>
        <CardDescription>
          {article ? 'Update the article content and metadata' : 'Add educational content for patients'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter article title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your article content here..."
              rows={15}
              className="font-mono text-sm"
              required
            />
            <p className="text-xs text-muted-foreground">
              Tip: Use line breaks to separate paragraphs
            </p>
          </div>

          <div className="flex gap-3">
            <Button type="submit" disabled={isLoading} className="gap-2">
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {article ? 'Update Article' : 'Create Article'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
