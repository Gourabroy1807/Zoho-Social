import { useState } from 'react';
import { Search, Send, CheckCheck, User } from 'lucide-react';

export default function Messages() {
    const [selectedChat, setSelectedChat] = useState(0);

    const conversations = [
        {
            id: 0,
            name: 'Alex Johnson',
            handle: '@alexj_design',
            platform: 'Twitter / X',
            lastMessage: 'Thanks for the quick response! When will the new feature be available?',
            time: '12m ago',
            unread: true,
        },
        {
            id: 1,
            name: 'Sarah Connor',
            handle: 'sarah.connor@sky.io',
            platform: 'LinkedIn',
            lastMessage: 'We would love to partner with Filmcut for our upcoming event series.',
            time: '1h ago',
            unread: false,
        },
        {
            id: 2,
            name: 'Marcus Brody',
            handle: '@brodymedia',
            platform: 'Instagram',
            lastMessage: 'Can you send over the licensing details for the media kit?',
            time: 'Yesterday',
            unread: false,
        },
    ];

    return (
        <div className="p-6 max-w-10xl mx-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Direct Messages</h1>
                    <p className="text-sm text-slate-500">Communicate directly with clients, prospects, and social followers.</p>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg shadow-xs flex h-[620px] overflow-hidden">
                {/* Conversation List */}
                <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50/50">
                    <div className="p-3 border-b border-slate-200">
                        <div className="relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                        {conversations.map((chat) => (
                            <div
                                key={chat.id}
                                onClick={() => setSelectedChat(chat.id)}
                                className={`p-3.5 cursor-pointer transition flex items-start gap-3 ${selectedChat === chat.id ? 'bg-blue-50/70 border-l-4 border-blue-600' : 'hover:bg-slate-100/70'
                                    }`}
                            >
                                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 shrink-0 font-semibold text-xs">
                                    <User className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-semibold text-slate-800 truncate">{chat.name}</h3>
                                        <span className="text-[11px] text-slate-400">{chat.time}</span>
                                    </div>
                                    <div className="text-[11px] text-blue-600 font-medium">{chat.platform}</div>
                                    <p className="text-xs text-slate-500 truncate mt-0.5">{chat.lastMessage}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Panel */}
                <div className="flex-1 flex flex-col bg-white">
                    <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                                {conversations[selectedChat].name.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800">{conversations[selectedChat].name}</h3>
                                <div className="text-xs text-slate-500">
                                    {conversations[selectedChat].handle} • {conversations[selectedChat].platform}
                                </div>
                            </div>
                        </div>
                        <span className="text-xs bg-emerald-50 text-emerald-700 font-medium px-2 py-0.5 rounded border border-emerald-200">
                            Connected
                        </span>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/40">
                        <div className="flex justify-start">
                            <div className="max-w-md bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-700 shadow-2xs">
                                Hello! I saw your recent post about the 2026 content calendar planner.
                                <div className="text-[10px] text-slate-400 mt-1 text-right">10:14 AM</div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <div className="max-w-md bg-blue-600 text-white rounded-lg p-3 text-xs shadow-2xs">
                                Hi {conversations[selectedChat].name}! We are rolling out full access over the next two weeks.
                                <div className="text-[10px] text-blue-200 mt-1 flex items-center justify-end gap-1">
                                    <span>10:16 AM</span>
                                    <CheckCheck className="w-3 h-3" />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-start">
                            <div className="max-w-md bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-700 shadow-2xs">
                                {conversations[selectedChat].lastMessage}
                                <div className="text-[10px] text-slate-400 mt-1 text-right">{conversations[selectedChat].time}</div>
                            </div>
                        </div>
                    </div>

                    <div className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Type your reply..."
                            className="flex-1 text-xs px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-blue-500"
                        />
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 transition">
                            <Send className="w-3.5 h-3.5" />
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

