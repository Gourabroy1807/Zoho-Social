// src/hooks/useZohoApi.ts
import { useState, useEffect, useCallback } from 'react';
import { fetchChannels, fetchPosts, fetchInboxMessages, createPost, toggleChannelConnection } from '../services/api';
import type { Channel, Post, InboxMessage } from '../types/zoho';

export function useZohoData() {
    const [channels, setChannels] = useState<Channel[]>([]);
    const [posts, setPosts] = useState<Post[]>([]);
    const [inbox, setInbox] = useState<InboxMessage[]>([]);
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const [cData, pData, iData] = await Promise.all([
                fetchChannels(),
                fetchPosts(),
                fetchInboxMessages()
            ]);
            setChannels(cData);
            setPosts(pData);
            setInbox(iData);
        } catch (error) {
            console.error("Failed to load mock backend data", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;
        Promise.all([
            fetchChannels(),
            fetchPosts(),
            fetchInboxMessages()
        ]).then(([cData, pData, iData]) => {
            if (isMounted) {
                setChannels(cData);
                setPosts(pData);
                setInbox(iData);
                setLoading(false);
            }
        }).catch((error) => {
            if (isMounted) {
                console.error("Failed to load mock backend data", error);
                setLoading(false);
            }
        });

        return () => {
            isMounted = false;
        };
    }, []);

    const handleCreatePost = async (newPost: Omit<Post, 'id' | 'reactions'>) => {
        await createPost(newPost);
        const updatedPosts = await fetchPosts();
        setPosts(updatedPosts);
    };

    const handleToggleConnection = async (id: string) => {
        const updatedChannels = await toggleChannelConnection(id);
        setChannels(updatedChannels);
    };

    return {
        channels,
        posts,
        inbox,
        loading,
        handleCreatePost,
        handleToggleConnection,
        refreshData: loadData
    };
}

export { useZohoData as useZohoApi };
export default useZohoData;
