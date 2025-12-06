import { Search, MoreHorizontal } from 'lucide-react';

export default function RightSection() {
    return (
        <div className="right-section">
            <div className="search-box">
                <Search size={20} color="#71767b" />
                <input type="text" placeholder="Search" className="search-input" />
            </div>

            <div className="widget">
                <div className="widget-header">Subscribe to Premium</div>
                <div className="widget-item" style={{ display: 'block' }}>
                    <p style={{ marginBottom: '12px', lineHeight: '20px' }}>
                        Subscribe to unlock new features and if eligible, receive a share of ads revenue.
                    </p>
                    <button className="tweet-button" style={{ width: 'auto', padding: '8px 16px', fontSize: '15px' }}>
                        Subscribe
                    </button>
                </div>
            </div>

            <div className="widget">
                <div className="widget-header">What's happening</div>
                <div className="widget-item">
                    <div>
                        <div className="trending-meta">Technology · Trending</div>
                        <div className="trending-title">Artificial Intelligence</div>
                        <div className="trending-count">500K posts</div>
                    </div>
                    <MoreHorizontal size={16} color="#71767b" />
                </div>
                <div className="widget-item">
                    <div>
                        <div className="trending-meta">Sports · Trending</div>
                        <div className="trending-title">Super Bowl</div>
                        <div className="trending-count">2.1M posts</div>
                    </div>
                    <MoreHorizontal size={16} color="#71767b" />
                </div>
                <div className="widget-item">
                    <div>
                        <div className="trending-meta">Politics · Trending</div>
                        <div className="trending-title">Elections 2024</div>
                        <div className="trending-count">1.5M posts</div>
                    </div>
                    <MoreHorizontal size={16} color="#71767b" />
                </div>
            </div>

            <div className="widget">
                <div className="widget-header">Who to follow</div>
                <div className="widget-item">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=elon"
                            alt="Elon Musk"
                            className="user-avatar"
                        />
                        <div className="user-info">
                            <span className="user-name">Elon Musk</span>
                            <span className="user-handle">@elonmusk</span>
                        </div>
                    </div>
                    <button className="follow-btn">Follow</button>
                </div>
                <div className="widget-item">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=google"
                            alt="Google"
                            className="user-avatar"
                        />
                        <div className="user-info">
                            <span className="user-name">Google</span>
                            <span className="user-handle">@google</span>
                        </div>
                    </div>
                    <button className="follow-btn">Follow</button>
                </div>
            </div>
        </div>
    );
}
