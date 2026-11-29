interface SettingsSidebarProps {
    activeTab?: string;
    onSelectTab?: (tab: string) => void;
}

export default function SettingsSidebar({ activeTab = 'brand', onSelectTab }: SettingsSidebarProps) {
    const brandLinks = [
        { id: 'brand', label: 'Brand Information' },
        { id: 'channels', label: 'Social Channels' },
        { id: 'integrations', label: 'Integrations' },
        { id: 'members', label: 'Brand Members' },
        { id: 'publishing', label: 'Publishing' },
        { id: 'inbox', label: 'Inbox Preferences' },
        { id: 'roles', label: 'Roles & Permissions' },
        { id: 'notifications', label: 'Notifications' },
    ];

    const generalLinks = [
        { id: 'preferences', label: 'Preferences' },
        { id: 'all-members', label: 'All Members' },
        { id: 'portal', label: 'Portal Settings' },
        { id: 'audit', label: 'Audit Log' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-slate-200 p-5 shrink-0 flex flex-col gap-6 text-sm">
            <div>
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Brand Settings
                </h2>
                <div className="flex flex-col gap-1">
                    {brandLinks.map((link) => {
                        const isActive = activeTab === link.id;
                        return (
                            <button
                                key={link.id}
                                onClick={() => onSelectTab?.(link.id)}
                                className={`text-left px-3 py-2 rounded-md font-medium text-xs transition cursor-pointer ${
                                    isActive
                                        ? 'bg-blue-50 text-blue-700 font-semibold border-l-2 border-blue-600'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                {link.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div>
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    General Settings
                </h2>
                <div className="flex flex-col gap-1">
                    {generalLinks.map((link) => {
                        const isActive = activeTab === link.id;
                        return (
                            <button
                                key={link.id}
                                onClick={() => onSelectTab?.(link.id)}
                                className={`text-left px-3 py-2 rounded-md font-medium text-xs transition cursor-pointer ${
                                    isActive
                                        ? 'bg-blue-50 text-blue-700 font-semibold border-l-2 border-blue-600'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                {link.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </aside>
    );
}
