import { useState, useEffect } from 'react';
import { useCreateVideo, useUpdateVideo } from '../hooks/useVideos';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import type { Video } from '../backend';
import { useAuth } from '../hooks/useAuth';

interface VideoEditorProps {
  video: Video | null;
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

export function VideoEditor({ video, onSuccess }: VideoEditorProps) {
  const [title, setTitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const { userProfile } = useAuth();

  const createMutation = useCreateVideo();
  const updateMutation = useUpdateVideo();

  useEffect(() => {
    if (video) {
      setTitle(video.title);
      setYoutubeUrl(video.youtubeUrl);
      setDescription(video.description);
      setCategory(video.category);
    } else {
      setTitle('');
      setYoutubeUrl('');
      setDescription('');
      setCategory('');
    }
  }, [video]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !youtubeUrl.trim() || !description.trim() || !category) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!userProfile) {
      toast.error('User profile not found');
      return;
    }

    try {
      if (video) {
        await updateMutation.mutateAsync({
          id: video.id,
          title: title.trim(),
          youtubeUrl: youtubeUrl.trim(),
          description: description.trim(),
          author: userProfile.name,
          category,
        });
        toast.success('Video updated successfully');
      } else {
        await createMutation.mutateAsync({
          title: title.trim(),
          youtubeUrl: youtubeUrl.trim(),
          description: description.trim(),
          author: userProfile.name,
          category,
        });
        toast.success('Video created successfully');
      }
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save video');
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{video ? 'Edit Video' : 'Create New Video'}</CardTitle>
        <CardDescription>
          {video ? 'Update the video details and metadata' : 'Add educational video content for patients'}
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
              placeholder="Enter video title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="youtubeUrl">YouTube URL *</Label>
            <Input
              id="youtubeUrl"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              required
            />
            <p className="text-xs text-muted-foreground">
              Enter the full YouTube video URL
            </p>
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
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a description for this video..."
              rows={8}
              className="text-sm"
              required
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" disabled={isLoading} className="gap-2">
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {video ? 'Update Video' : 'Create Video'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
