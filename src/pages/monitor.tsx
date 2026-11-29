import { Plus, Search, Radio, Hash, MessageCircle } from 'lucide-react';

export default function Monitor() {
    const columns = [
        {
            title: 'Brand Mentions',
            platform: 'Twitter / X',
            icon: Hash,
            items: [
                {
                    user: 'TechReviewDaily',
                    handle: '@techreview',
                    time: '18m',
                    text: 'Testing out the new social scheduling suite from @filmcut_app. Huge time saver for multi-channel video previews!',
                },
                {
                    user: 'Maya Lin',
                    handle: '@mayalindesign',
                    time: '2h',
                    text: 'Loving the clean UX of @filmcut_app. Gives Zoho Social and Buffer a run for their money.',
                },
                {
                    user: 'MarketingPulse',
                    handle: '@mktgpulse',
                    time: '5h',
                    text: 'Our team spotlight on @filmcut_app is live now. Great collaborative features for agency managers.',
                },
            ],
        },
        {
            title: 'Keyword: #SocialMediaMarketing',
            platform: 'All Networks',
            icon: Search,
            items: [
                {
                    user: 'Digital Trends',
                    handle: '@digitaltrends',
                    time: '42m',
                    text: 'The biggest mistake in #SocialMediaMarketing in 2026? Failing to repurpose vertical videos across reels and shorts.',
                },
                {
                    user: 'GrowthHack Weekly',
                    handle: '@growthweekly',
                    time: '3h',
                    text: 'Benchmark study: Best times to publish for B2B engagement on LinkedIn vs X. Read full data.',
                },
            ],
        },
        {
            title: 'Competitor Listening',
            platform: 'Industry Stream',
            icon: Radio,
            items: [
                {
                    user: 'SaaS Insights',
                    handle: '@saasinsights',
                    time: '1h',
                    text: 'Social media management tools are shifting rapidly toward embedded AI workflows and cross-posting automation.',
                },
                {
                    user: 'CloudWatch',
                    handle: '@cloudwatch',
                    time: '4h',
                    text: 'Zoho suite announces quarterly expansion into unified customer experience and creator platforms.',
                },
            ],
        },
    ];

    return (
        <div className="p-6 max-w-10xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-3 border-b border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Listening & Monitor</h1>
                    <p className="text-sm text-slate-500">Track real-time conversations, hashtags, competitors, and mentions across social networks.</p>
                </div>
                <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-medium transition cursor-pointer">
                    <Plus className="w-3.5 h-3.5" />
                    Add Column
                </button>
            </div>

            {/* Multi-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {columns.map((col, idx) => {
                    const Icon = col.icon;
                    return (
                        <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col h-[650px]">
                            {/* Column Header */}
                            <div className="flex items-center justify-between pb-3 border-b border-slate-200 bg-white p-3 rounded-md mb-3 shadow-2xs">
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 rounded bg-blue-50 text-blue-600">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-bold text-slate-800">{col.title}</h3>
                                        <span className="text-[11px] text-slate-500">{col.platform}</span>
                                    </div>
                                </div>
                                <span className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer">•••</span>
                            </div>

                            {/* Column Cards */}
                            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                                {col.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="bg-white border border-slate-200 rounded-lg p-3.5 shadow-2xs hover:border-slate-300 transition">
                                        <div className="flex items-center justify-between mb-1.5">
                                            <div className="text-xs font-semibold text-slate-800">{item.user}</div>
                                            <div className="text-[11px] text-slate-400">{item.time}</div>
                                        </div>
                                        <div className="text-[11px] text-slate-500 mb-2">{item.handle}</div>
                                        <p className="text-xs text-slate-700 leading-relaxed mb-3">{item.text}</p>
                                        <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-slate-400 text-xs">
                                            <button className="hover:text-blue-600 flex items-center gap-1">
                                                <MessageCircle className="w-3.5 h-3.5" /> Reply
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

