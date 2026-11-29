import { useState } from 'react';
import { CheckCircle, AlertCircle, Plus, RefreshCw, Loader2, Globe, Users, BarChart3, Radio } from 'lucide-react';
import { useZohoData } from '../hooks/useZohoApi';
import type { Channel } from '../types/zoho';

const platformColors: Record<string, { bg: string; text: string; border: string }> = {
    facebook: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    twitter: { bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-200' },
    linkedin: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
    instagram: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200' },
    youtube: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' },
};

export default function Connections() {
    const { channels, loading, handleToggleConnection, refreshData } = useZohoData();
    const [togglingId, setTogglingId] = useState<string | null>(null);

    const onToggle = async (channelId: string) => {
        setTogglingId(channelId);
        try {
            await handleToggleConnection(channelId);
        } finally {
            setTogglingId(null);
        }
    };

    const connectedCount = channels.filter((c: Channel) => c.isConnected).length;

    return (
        <div className="p-6 max-w-10xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Social Channels & Connections</h1>
                    <p className="text-sm text-slate-500">
                        Manage your authenticated social networks, permissions, and publishing profiles.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => refreshData()}
                        disabled={loading}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 transition cursor-pointer disabled:opacity-50"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                    <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-medium transition cursor-pointer">
                        <Plus className="w-3.5 h-3.5" />
                        Connect Channel
                    </button>
                </div>
            </div>

            {/* Quick Status Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Connected Channels</span>
                        <Radio className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">
                        {connectedCount} <span className="text-xs font-normal text-slate-400">/ {channels.length} active</span>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Total Audience Reach</span>
                        <Globe className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">
                        {channels.reduce((acc: number, c: Channel) => acc + c.reach, 0).toLocaleString()}
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                        <span>Total Social Followers</span>
                        <Users className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mt-2">
                        {channels.reduce((acc: number, c: Channel) => acc + c.totalFollowers, 0).toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Channel List */}
            <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-800">Your Connected Accounts</h2>

                {loading && channels.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-12 flex items-center justify-center text-slate-500">
                        <Loader2 className="w-5 h-5 animate-spin mr-2 text-blue-600" />
                        Loading social channels...
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {channels.map((channel: Channel) => {
                            const styling = platformColors[channel.platform] || {
                                bg: 'bg-slate-50',
                                text: 'text-slate-600',
                                border: 'border-slate-200',
                            };
                            const isToggling = togglingId === channel.id;

                            return (
                                <div
                                    key={channel.id}
                                    className="bg-white border border-slate-200 rounded-lg p-5 shadow-2xs flex flex-col justify-between space-y-4 hover:border-slate-300 transition"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={channel.avatarUrl}
                                                alt={channel.name}
                                                className="w-12 h-12 rounded-full object-cover border border-slate-200"
                                            />
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-semibold text-slate-800">{channel.name}</h3>
                                                    <span
                                                        className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded border ${styling.bg} ${styling.text} ${styling.border}`}
                                                    >
                                                        {channel.platform}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-400 mt-0.5">ID: {channel.id}</p>
                                            </div>
                                        </div>

                                        {channel.isConnected ? (
                                            <span className="flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                                                <CheckCircle className="w-3.5 h-3.5" />
                                                Connected
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                                                <AlertCircle className="w-3.5 h-3.5" />
                                                Disconnected
                                            </span>
                                        )}
                                    </div>

                                    {/* Stats grid */}
                                    <div className="grid grid-cols-3 gap-2 py-2 bg-slate-50/60 rounded-md px-3 border border-slate-100 text-xs">
                                        <div>
                                            <div className="text-slate-400">Followers</div>
                                            <div className="font-semibold text-slate-700 mt-0.5">
                                                {channel.totalFollowers.toLocaleString()}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-slate-400">Posts</div>
                                            <div className="font-semibold text-slate-700 mt-0.5">
                                                {channel.postsCount}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-slate-400">Reach</div>
                                            <div className="font-semibold text-slate-700 mt-0.5">
                                                {channel.reach.toLocaleString()}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action button */}
                                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                                        <span className="text-xs text-slate-400 flex items-center gap-1">
                                            <BarChart3 className="w-3.5 h-3.5" />
                                            +{channel.newFollowers} new this week
                                        </span>
                                        <button
                                            onClick={() => onToggle(channel.id)}
                                            disabled={isToggling}
                                            className={`text-xs px-3 py-1.5 rounded font-medium transition cursor-pointer flex items-center gap-1.5 ${channel.isConnected
                                                    ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                                                    : 'bg-blue-600 text-white hover:bg-blue-700'
                                                }`}
                                        >
                                            {isToggling && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                                            {channel.isConnected ? 'Disconnect' : 'Connect Channel'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
