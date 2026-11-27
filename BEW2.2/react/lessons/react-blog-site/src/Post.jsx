import Comment from "./Comment.jsx";

export default function Post({ title, author, content, comments }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>By {author}</p>
      <p>{content}</p>
      {comments.map((comment, index) => (
        <Comment key={index} text={comment} />
      ))}
    </div>
  );
}

// as an identifier
// use loop to create multiple element
// USE .map TO CREATE ANY TYPE OF ELEMENT, NEED TO GIVE A KEY