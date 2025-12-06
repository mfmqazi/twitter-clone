'use client';

import { useState } from 'react';
import { Image, FileText, Smile, Calendar, MapPin } from 'lucide-react';
import { createTweet } from '@/app/actions';

export default function TweetInput() {
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!content.trim() || isSubmitting) return;

        setIsSubmitting(true);
        try {
            await createTweet(content);
            setContent('');
        } catch (error) {
            console.error('Failed to tweet:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="tweet-input-area">
            <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=antigravity"
                alt="User Avatar"
                className="input-avatar"
            />
            <div className="input-box">
                <textarea
                    className="tweet-textarea"
                    placeholder="What is happening?!"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={2}
                />
                <div className="input-actions">
                    <div className="action-icons">
                        <div className="action-icon"><Image size={20} /></div>
                        <div className="action-icon"><FileText size={20} /></div>
                        <div className="action-icon"><Smile size={20} /></div>
                        <div className="action-icon"><Calendar size={20} /></div>
                        <div className="action-icon"><MapPin size={20} /></div>
                    </div>
                    <button
                        className={`tweet-submit ${content.trim() ? 'active' : ''}`}
                        onClick={handleSubmit}
                        disabled={!content.trim() || isSubmitting}
                    >
                        Post
                    </button>
                </div>
            </div>
        </div>
    );
}
