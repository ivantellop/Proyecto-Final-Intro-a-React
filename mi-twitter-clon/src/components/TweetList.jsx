import Tweet from "./Tweet.jsx";

const TweetList = ({ tweets, onLike, onDelete }) => {
  return (
    <div>
      {tweets.map((tweet) => (
        <Tweet
          key={tweet.id}
          tweet={tweet}
          onLike={onLike}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TweetList;
