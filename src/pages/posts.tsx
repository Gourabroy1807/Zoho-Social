import { useState } from 'react';
import { Calendar, Filter, Clock, CheckCircle2, FileText, ChevronRight } from 'lucide-react';

export default function Posts() {
    const [activeTab, setActiveTab] = useState<'published' | 'scheduled' | 'drafts'>('published');

    return (
        <div className="p-6 max-w-10xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Posts & Publishing</h1>
                    <p className="text-sm text-slate-500">Plan, compose, review, and manage social media content across all networks.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50">
                        <Filter className="w-3.5 h-3.5" /> Filter Channels
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50">
                        <Calendar className="w-3.5 h-3.5" /> Calendar View
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 gap-6 text-sm font-medium">
                <button
                    onClick={() => setActiveTab('published')}
                    className={`pb-3 flex items-center gap-2 border-b-2 transition ${activeTab === 'published'
                            ? 'border-blue-600 text-blue-600 font-semibold'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                >
                    <CheckCircle2 className="w-4 h-4" />
                    Published (128)
                </button>
                <button
                    onClick={() => setActiveTab('scheduled')}
                    className={`pb-3 flex items-center gap-2 border-b-2 transition ${activeTab === 'scheduled'
                            ? 'border-blue-600 text-blue-600 font-semibold'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                >
                    <Clock className="w-4 h-4" />
                    Scheduled (9)
                </button>
                <button
                    onClick={() => setActiveTab('drafts')}
                    className={`pb-3 flex items-center gap-2 border-b-2 transition ${activeTab === 'drafts'
                            ? 'border-blue-600 text-blue-600 font-semibold'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                >
                    <FileText className="w-4 h-4" />
                    Drafts (4)
                </button>
            </div>

            {/* Posts List */}
            <div className="space-y-3">
                {[
                    {
                        channel: 'LinkedIn',
                        account: 'Filmcut Studio',
                        time: 'Published 2 hours ago by Rachel Green',
                        content: 'Productivity workflows are evolving fast with intelligent automation. How has your content calendar adapted in 2026?',
                        stats: '64 Likes • 14 Comments • 5 Shares',
                    },
                    {
                        channel: 'Twitter / X',
                        account: '@filmcut_app',
                        time: 'Published yesterday at 4:30 PM',
                        content: 'Quick tip: Schedule your community posts when your audience is most engaged. Our predictive timing tool recommends 11:00 AM EST!',
                        stats: '142 Likes • 28 Retweets • 12 Replies',
                    },
                    {
                        channel: 'Instagram',
                        account: 'filmcut_creatives',
                        time: 'Published Nov 02 at 7:15 PM',
                        content: 'Carousel breakdown: 5 key principles of human-centric UX design in modern SaaS applications. Swipe left to see! 👉',
                        stats: '389 Likes • 45 Comments',
                    },
                ].map((post, index) => (
                    <div key={index} className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition shadow-2xs">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                                    {post.channel}
                                </span>
                                <span className="text-xs font-medium text-slate-700">{post.account}</span>
                                <span className="text-xs text-slate-400">•</span>
                                <span className="text-xs text-slate-400">{post.time}</span>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600 text-sm font-semibold">•••</button>
                        </div>
                        <p className="text-sm text-slate-800 my-2 leading-relaxed">{post.content}</p>
                        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                            <span>{post.stats}</span>
                            <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-0.5">
                                View Analytics <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

