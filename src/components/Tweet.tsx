import { MessageCircle, Repeat2, Heart, BarChart2, Share } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface TweetProps {
    tweet: {
        id: string;
        content: string;
        createdAt: Date;
        author: {
            name: string;
            username: string;
            image: string | null;
        };
        _count?: {
            likes: number;
        };
    };
}

export default function Tweet({ tweet }: TweetProps) {
    return (
        <div className="tweet">
            <img
                src={tweet.author.image || "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png"}
                alt={tweet.author.name}
                className="user-avatar"
            />
            <div className="tweet-content">
                <div className="tweet-header">
                    <span className="tweet-name">{tweet.author.name}</span>
                    <span className="tweet-handle">@{tweet.author.username}</span>
                    <span className="tweet-time">
                        {/* We'll handle date formatting later or use a library like date-fns */}
                        {new Date(tweet.createdAt).toLocaleDateString()}
                    </span>
                </div>
                <div className="tweet-text">{tweet.content}</div>
                <div className="tweet-actions">
                    <div className="tweet-action">
                        <div className="tweet-action-icon">
                            <MessageCircle size={18} />
                        </div>
                        <span>24</span>
                    </div>
                    <div className="tweet-action">
                        <div className="tweet-action-icon">
                            <Repeat2 size={18} />
                        </div>
                        <span>5</span>
                    </div>
                    <div className="tweet-action like">
                        <div className="tweet-action-icon">
                            <Heart size={18} />
                        </div>
                        <span>{tweet._count?.likes || 0}</span>
                    </div>
                    <div className="tweet-action">
                        <div className="tweet-action-icon">
                            <BarChart2 size={18} />
                        </div>
                        <span>1.2K</span>
                    </div>
                    <div className="tweet-action">
                        <div className="tweet-action-icon">
                            <Share size={18} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
