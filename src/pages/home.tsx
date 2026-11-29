import { useZohoData } from '../hooks/useZohoApi';
import { Loader2, TrendingUp, Users, Send, Eye, Radio, MessageSquare, Heart } from 'lucide-react';
import type { Channel, Post } from '../types/zoho';

const platformBadgeStyles: Record<string, string> = {
    facebook: 'bg-blue-50 text-blue-700 border-blue-200',
    twitter: 'bg-sky-50 text-sky-700 border-sky-200',
    linkedin: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    instagram: 'bg-pink-50 text-pink-700 border-pink-200',
    youtube: 'bg-red-50 text-red-700 border-red-200',
};

export default function Home() {
    const { channels, posts, loading } = useZohoData();

    if (loading && channels.length === 0) {
        return (
            <div className="min-h-[500px] flex items-center justify-center text-slate-500">
                <Loader2 className="w-6 h-6 animate-spin mr-2 text-blue-600" />
                Loading Zoho Social dashboard...
            </div>
        );
    }

    const totalAudience = channels.reduce((sum: number, c: Channel) => sum + c.totalFollowers, 0);
    const totalReach = channels.reduce((sum: number, c: Channel) => sum + c.reach, 0);
    const totalNewFollowers = channels.reduce((sum: number, c: Channel) => sum + c.newFollowers, 0);
    const activeChannelsCount = channels.filter((c: Channel) => c.isConnected).length;

    return (
        <div className="p-6 max-w-10xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Brand Health Overview</h1>
                    <p className="text-sm text-slate-500">
                        Performance summary and live activity for Filmcut across all connected channels.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        {activeChannelsCount} Active Networks
                    </span>
                </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Total Audience</span>
                        <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">{totalAudience.toLocaleString()}</div>
                    <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" /> +{totalNewFollowers} this week
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Total Reach</span>
                        <Eye className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">{totalReach.toLocaleString()}</div>
                    <div className="text-xs text-slate-400 mt-1">Impressions across all posts</div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Total Posts</span>
                        <Send className="w-4 h-4 text-violet-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">
                        {channels.reduce((sum: number, c: Channel) => sum + c.postsCount, 0)}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">Published content pieces</div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Network Health</span>
                        <Radio className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">
                        {channels.length > 0
                            ? Math.round((activeChannelsCount / channels.length) * 100)
                            : 0}%
                    </div>
                    <div className="text-xs text-emerald-600 mt-1">Operational & Connected</div>
                </div>
            </div>

            {/* Channels Grid */}
            <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-800">Channel Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {channels.map((channel: Channel) => {
                        const badgeStyle = platformBadgeStyles[channel.platform] || 'bg-slate-100 text-slate-700 border-slate-200';

                        return (
                            <div
                                key={channel.id}
                                className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs hover:border-slate-300 transition space-y-4"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={channel.avatarUrl}
                                            alt={channel.name}
                                            className="w-10 h-10 rounded-full object-cover border border-slate-200"
                                        />
                                        <div>
                                            <h3 className="font-semibold text-slate-800 text-sm">{channel.name}</h3>
                                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${badgeStyle}`}>
                                                {channel.platform}
                                            </span>
                                        </div>
                                    </div>
                                    <span
                                        className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${channel.isConnected
                                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                            }`}
                                    >
                                        {channel.isConnected ? 'Connected' : 'Disconnected'}
                                    </span>
                                </div>

                                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                                    <div>
                                        <span className="text-slate-400 block text-[11px]">Followers</span>
                                        <span className="font-semibold text-slate-800">{channel.totalFollowers.toLocaleString()}</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block text-[11px]">New Gain</span>
                                        <span className="font-semibold text-emerald-600">+{channel.newFollowers}</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block text-[11px]">Total Reach</span>
                                        <span className="font-semibold text-slate-800">{channel.reach.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Recent Posts Feed */}
            {posts.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-slate-800">Recent Published Content</h2>
                    <div className="space-y-3">
                        {posts.map((post: Post) => (
                            <div
                                key={post.id}
                                className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs hover:border-slate-300 transition"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded border ${platformBadgeStyles[post.platform] || 'bg-slate-50 text-slate-700 border-slate-200'
                                                }`}
                                        >
                                            {post.platform}
                                        </span>
                                        <span className="text-xs font-semibold text-slate-700">{post.channelName}</span>
                                        <span className="text-xs text-slate-400">•</span>
                                        <span className="text-xs text-slate-400">{post.timestamp}</span>
                                    </div>
                                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 capitalize">
                                        {post.status}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-800 my-2">{post.content}</p>
                                {post.mediaUrl && (
                                    <img
                                        src={post.mediaUrl}
                                        alt="Post attachment"
                                        className="h-44 w-auto rounded-md object-cover border border-slate-200 my-2"
                                    />
                                )}
                                <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100">
                                    <span className="flex items-center gap-1 text-rose-600 font-medium">
                                        <Heart className="w-3.5 h-3.5 fill-rose-50 text-rose-600" />
                                        {post.reactions} Reactions
                                    </span>
                                    <span className="flex items-center gap-1 text-slate-400">
                                        <MessageSquare className="w-3.5 h-3.5" /> Comments enabled
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
