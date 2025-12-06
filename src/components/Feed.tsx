import TweetInput from './TweetInput';
import Tweet from './Tweet';
import { getTweets } from '@/app/actions';

export default async function Feed() {
    const tweets = await getTweets();

    return (
        <div className="main-feed">
            <div className="feed-header">
                <h1 className="feed-title">Home</h1>
            </div>

            <TweetInput />

            <div>
                {tweets.map((tweet) => (
                    <Tweet key={tweet.id} tweet={tweet} />
                ))}
            </div>
        </div>
    );
}
