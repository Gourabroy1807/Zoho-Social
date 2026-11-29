// src/types/zoho.ts

export interface Channel {
    id: string;
    platform: 'facebook' | 'twitter' | 'linkedin' | 'instagram' | 'youtube';
    name: string;
    avatarUrl: string;
    totalFollowers: number;
    newFollowers: number;
    postsCount: number;
    reach: number;
    isConnected: boolean;
}

export interface Post {
    id: string;
    channelId: string;
    channelName: string;
    platform: string;
    content: string;
    mediaUrl?: string;
    timestamp: string;
    status: 'published' | 'scheduled' | 'draft';
    reactions: number;
}

export interface InboxMessage {
    id: string;
    platform: string;
    senderName: string;
    senderAvatar: string;
    message: string;
    timestamp: string;
    unread: boolean;
}