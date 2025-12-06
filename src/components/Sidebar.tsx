import Link from 'next/link';
import { Home, Search, Bell, Mail, Bookmark, User, MoreHorizontal, Twitter } from 'lucide-react';

export default function Sidebar() {
    return (
        <div className="sidebar">
            <div>
                <Link href="/" className="sidebar-logo">
                    <Twitter fill="white" size={30} />
                </Link>

                <nav>
                    <Link href="/" className="nav-item active">
                        <Home />
                        <span>Home</span>
                    </Link>
                    <Link href="#" className="nav-item">
                        <Search />
                        <span>Explore</span>
                    </Link>
                    <Link href="#" className="nav-item">
                        <Bell />
                        <span>Notifications</span>
                    </Link>
                    <Link href="#" className="nav-item">
                        <Mail />
                        <span>Messages</span>
                    </Link>
                    <Link href="#" className="nav-item">
                        <Bookmark />
                        <span>Bookmarks</span>
                    </Link>
                    <Link href="#" className="nav-item">
                        <User />
                        <span>Profile</span>
                    </Link>
                    <button className="nav-item">
                        <MoreHorizontal />
                        <span>More</span>
                    </button>
                </nav>

                <button className="tweet-button">Post</button>
            </div>

            <div className="user-profile">
                <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=antigravity"
                    alt="User Avatar"
                    className="user-avatar"
                />
                <div className="user-info">
                    <span className="user-name">Antigravity</span>
                    <span className="user-handle">@antigravity</span>
                </div>
                <MoreHorizontal size={16} />
            </div>
        </div>
    );
}
