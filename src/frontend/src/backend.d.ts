import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Video {
    id: bigint;
    title: string;
    isPublished: boolean;
    publishDate: Time;
    description: string;
    author: string;
    category: string;
    youtubeUrl: string;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export interface Article {
    id: bigint;
    title: string;
    content: string;
    isPublished: boolean;
    publishDate: Time;
    author: string;
    category: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createArticle(title: string, content: string, author: string, category: string): Promise<bigint>;
    createVideo(title: string, youtubeUrl: string, description: string, author: string, category: string): Promise<bigint>;
    deleteArticle(id: bigint): Promise<void>;
    deleteVideo(id: bigint): Promise<void>;
    getAllPublishedArticles(): Promise<Array<Article>>;
    getAllPublishedVideos(): Promise<Array<Video>>;
    getArticle(id: bigint): Promise<Article | null>;
    getArticlesByCategory(category: string): Promise<Array<Article>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVideo(id: bigint): Promise<Video | null>;
    getVideosByCategory(category: string): Promise<Array<Video>>;
    isCallerAdmin(): Promise<boolean>;
    publishArticle(id: bigint): Promise<void>;
    publishVideo(id: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateArticle(id: bigint, title: string, content: string, author: string, category: string): Promise<void>;
    updateVideo(id: bigint, title: string, youtubeUrl: string, description: string, author: string, category: string): Promise<void>;
}
