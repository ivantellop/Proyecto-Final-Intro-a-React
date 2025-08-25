const Tweet = ({ tweet, onLike, onDelete }) => {
  return (
    <div className="tweet">
      <p>{tweet.text}</p>
      <button onClick={() => onLike(tweet.id)}>❤ {tweet.likes}</button>
      <button onClick={() => onDelete(tweet.id)}>❌</button>
    </div>
  );
};

export default Tweet;
