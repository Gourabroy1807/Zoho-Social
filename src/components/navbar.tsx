import { NavLink, Link } from 'react-router-dom';
import { Plus, Bell, Settings, Megaphone, Grid } from 'lucide-react';

interface NavbarProps {
    onNewPostClick?: () => void;
}

export default function Navbar({ onNewPostClick }: NavbarProps) {
    const navItemClass = ({ isActive }: { isActive: boolean }) =>
        `px-3 py-1.5 rounded transition text-sm font-medium ${isActive
            ? 'text-white bg-slate-800/80 border-b-2 border-blue-500'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
        }`;

    return (
        <header className="h-14 bg-[#071c47] border-b border-slate-800 flex items-center justify-between px-4 sticky top-0 z-50 text-slate-200">
            <div className="flex items-center gap-6">
                {/* Logo & Brand Selector */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/"
                        title="Zoho Social Home"
                        className="w-7 h-7 rounded-full border-2 border-blue-500 flex items-center justify-center hover:border-blue-400 transition"
                    >
                        <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                    </Link>
                    <button className="flex items-center gap-2 bg-[#172033] hover:bg-[#1e2a42] px-3 py-1 rounded text-sm text-slate-200 font-medium transition cursor-pointer">
                        <span className="w-5 h-5 bg-blue-600 rounded text-[11px] font-bold flex items-center justify-center text-white">F</span>
                        Filmcut...
                        <span className="text-xs text-slate-400">▼</span>
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="flex items-center gap-1">
                    <NavLink to="/" end className={navItemClass}>
                        Home
                    </NavLink>
                    <NavLink to="/posts" className={navItemClass}>
                        Posts
                    </NavLink>
                    <NavLink to="/messages" className={navItemClass}>
                        Messages
                    </NavLink>
                    <NavLink to="/inbox" className={navItemClass}>
                        Inbox
                    </NavLink>
                    <NavLink to="/monitor" className={navItemClass}>
                        Monitor
                    </NavLink>
                    <NavLink to="/connections" className={navItemClass}>
                        Connections
                    </NavLink>
                    <span className="text-slate-500 px-1 select-none">•••</span>
                </nav>
            </div>

            {/* Top Right Actions */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onNewPostClick}
                    className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded text-sm font-medium transition cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    New Post
                    <span className="text-xs ml-1 border-l border-blue-400 pl-1">▼</span>
                </button>
                <div className="h-5 w-[1px] bg-slate-800 mx-1"></div>
                <button className="p-1.5 text-slate-400 hover:text-slate-200 transition cursor-pointer" title="Notifications">
                    <Bell className="w-4 h-4" />
                </button>
                <NavLink
                    to="/settings"
                    title="Settings"
                    className={({ isActive }) =>
                        `p-1.5 rounded transition cursor-pointer ${isActive
                            ? 'text-white bg-slate-800 border-b-2 border-blue-500'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                        }`
                    }
                >
                    <Settings className="w-4 h-4" />
                </NavLink>
                <button className="p-1.5 text-slate-400 hover:text-slate-200 transition cursor-pointer" title="Announcements">
                    <Megaphone className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-slate-400 hover:text-slate-200 transition cursor-pointer" title="More Zoho Apps">
                    <Grid className="w-4 h-4" />
                </button>
                <div className="w-7 h-7 rounded-full bg-slate-700 text-xs font-semibold flex items-center justify-center text-slate-200 ml-1">
                    RG
                </div>
            </div>
        </header>
    );
}
