import { useState } from 'react';
import { Check, MessageSquare, AtSign, Filter, RefreshCw } from 'lucide-react';

export default function Inbox() {
    const [filter, setFilter] = useState<'all' | 'unread' | 'mentions'>('all');

    const inboxItems = [
        {
            id: 1,
            author: 'Elena Rostova',
            platform: 'Instagram',
            type: 'Comment',
            content: 'Is there a free trial for the enterprise tier? We have a team of 15 social managers.',
            time: '15 mins ago',
            status: 'Unread',
        },
        {
            id: 2,
            author: 'David Kim',
            platform: 'Twitter / X',
            type: 'Mention',
            content: 'Loving the analytics overhaul from @filmcut_app! The post timing heatmap is super accurate.',
            time: '45 mins ago',
            status: 'Read',
        },
        {
            id: 3,
            author: 'TechForward Labs',
            platform: 'LinkedIn',
            type: 'Comment',
            content: 'Great breakdown on team publishing approval workflows. Sharing this with our marketing staff.',
            time: '3 hours ago',
            status: 'Unread',
        },
        {
            id: 4,
            author: 'Jessica Miller',
            platform: 'Facebook',
            type: 'Review',
            content: '5 stars! Easiest multi-brand social media manager we have deployed so far.',
            time: 'Yesterday',
            status: 'Read',
        },
    ];

    const filteredItems = inboxItems.filter((item) => {
        if (filter === 'unread') return item.status === 'Unread';
        if (filter === 'mentions') return item.type === 'Mention';
        return true;
    });

    return (
        <div className="p-6 max-w-10xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Unified Inbox</h1>
                    <p className="text-sm text-slate-500">Monitor and respond to comments, mentions, and notifications across your social channels.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 transition">
                        <RefreshCw className="w-3.5 h-3.5" /> Refresh
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 transition">
                        <Filter className="w-3.5 h-3.5" /> Filter
                    </button>
                </div>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-2 text-xs font-medium">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1.5 rounded-full transition ${filter === 'all'
                            ? 'bg-blue-600 text-white font-semibold'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                >
                    All Messages ({inboxItems.length})
                </button>
                <button
                    onClick={() => setFilter('unread')}
                    className={`px-3 py-1.5 rounded-full transition ${filter === 'unread'
                            ? 'bg-blue-600 text-white font-semibold'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                >
                    Unread ({inboxItems.filter((i) => i.status === 'Unread').length})
                </button>
                <button
                    onClick={() => setFilter('mentions')}
                    className={`px-3 py-1.5 rounded-full transition ${filter === 'mentions'
                            ? 'bg-blue-600 text-white font-semibold'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                >
                    Mentions Only
                </button>
            </div>

            {/* Inbox stream */}
            <div className="space-y-3">
                {filteredItems.map((item) => (
                    <div
                        key={item.id}
                        className={`bg-white border rounded-lg p-4 transition shadow-2xs ${item.status === 'Unread' ? 'border-blue-300 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                            }`}
                    >
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                                    {item.platform}
                                </span>
                                <span className="text-xs font-medium text-slate-800">{item.author}</span>
                                <span className="text-xs text-slate-400">•</span>
                                <span className="text-xs text-slate-500 flex items-center gap-1">
                                    {item.type === 'Mention' ? <AtSign className="w-3 h-3 text-purple-600" /> : <MessageSquare className="w-3 h-3 text-blue-600" />}
                                    {item.type}
                                </span>
                            </div>
                            <span className="text-xs text-slate-400">{item.time}</span>
                        </div>
                        <p className="text-sm text-slate-800 mb-3">{item.content}</p>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                            <div className="flex items-center gap-3">
                                <button className="text-blue-600 hover:text-blue-800 font-medium">Reply</button>
                                <button className="text-slate-500 hover:text-slate-700">Assign to Team</button>
                            </div>
                            <button className="flex items-center gap-1 text-slate-400 hover:text-slate-600">
                                <Check className="w-3.5 h-3.5" /> Mark as Done
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
