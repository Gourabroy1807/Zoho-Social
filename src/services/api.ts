// src/services/api.ts
import type { Channel, Post, InboxMessage } from '../types/zoho';

// --- In-Memory Mock Database ---
let mockChannels: Channel[] = [
    {
        id: 'c1',
        platform: 'facebook',
        name: 'Filmcut.movies',
        avatarUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=100',
        totalFollowers: 1240,
        newFollowers: 45,
        postsCount: 12,
        reach: 3400,
        isConnected: true,
    },
    {
        id: 'c2',
        platform: 'twitter',
        name: 'Filmcut Official',
        avatarUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=100',
        totalFollowers: 850,
        newFollowers: 12,
        postsCount: 28,
        reach: 1900,
        isConnected: false,
    }
];

let mockPosts: Post[] = [
    {
        id: 'p1',
        channelId: 'c1',
        channelName: 'Filmcut.movies',
        platform: 'facebook',
        content: 'Checking out the new teaser trailer! What do you think?',
        mediaUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
        timestamp: '31 Oct at 12:02 AM',
        status: 'published',
        reactions: 14,
    }
];

let mockInbox: InboxMessage[] = [
    {
        id: 'm1',
        platform: 'facebook',
        senderName: 'Jane Doe',
        senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
        message: 'Loved your latest post! When is the release date?',
        timestamp: '10m ago',
        unread: true,
    }
];

// --- Simulated Asynchronous API Endpoints ---

// 1. Fetch Brand Health / Channels
export async function fetchChannels(): Promise<Channel[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...mockChannels]), 300);
    });
}

// 2. Toggle Connection State (for connections.tsx)
export async function toggleChannelConnection(channelId: string): Promise<Channel[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            mockChannels = mockChannels.map(c =>
                c.id === channelId ? { ...c, isConnected: !c.isConnected } : c
            );
            resolve([...mockChannels]);
        }, 400);
    });
}

// 3. Fetch Posts Feed (for home.tsx & posts.tsx)
export async function fetchPosts(): Promise<Post[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...mockPosts]), 300);
    });
}

// 4. Create a New Post
export async function createPost(postData: Omit<Post, 'id' | 'reactions'>): Promise<Post> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newPost: Post = {
                ...postData,
                id: Date.now().toString(),
                reactions: 0,
            };
            mockPosts.unshift(newPost);
            resolve(newPost);
        }, 400);
    });
}

// 5. Fetch Inbox Messages (for inbox.tsx)
export async function fetchInboxMessages(): Promise<InboxMessage[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...mockInbox]), 300);
    });
}