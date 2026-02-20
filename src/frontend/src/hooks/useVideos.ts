import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Video } from '../backend';

export function useGetPublishedVideos() {
  const { actor, isFetching } = useActor();

  return useQuery<Video[]>({
    queryKey: ['publishedVideos'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedVideos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllVideos() {
  const { actor, isFetching } = useActor();

  return useQuery<Video[]>({
    queryKey: ['allVideos'],
    queryFn: async () => {
      if (!actor) return [];
      const videos = await actor.getAllPublishedVideos();
      return videos;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetVideo(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Video | null>({
    queryKey: ['video', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getVideo(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      title,
      youtubeUrl,
      description,
      author,
      category,
    }: {
      title: string;
      youtubeUrl: string;
      description: string;
      author: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createVideo(title, youtubeUrl, description, author, category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allVideos'] });
      queryClient.invalidateQueries({ queryKey: ['publishedVideos'] });
    },
  });
}

export function useUpdateVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      title,
      youtubeUrl,
      description,
      author,
      category,
    }: {
      id: bigint;
      title: string;
      youtubeUrl: string;
      description: string;
      author: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateVideo(id, title, youtubeUrl, description, author, category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allVideos'] });
      queryClient.invalidateQueries({ queryKey: ['publishedVideos'] });
      queryClient.invalidateQueries({ queryKey: ['video'] });
    },
  });
}

export function useDeleteVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteVideo(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allVideos'] });
      queryClient.invalidateQueries({ queryKey: ['publishedVideos'] });
    },
  });
}

export function usePublishVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.publishVideo(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allVideos'] });
      queryClient.invalidateQueries({ queryKey: ['publishedVideos'] });
      queryClient.invalidateQueries({ queryKey: ['video'] });
    },
  });
}
