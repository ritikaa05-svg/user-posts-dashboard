
import type { Post } from "@/types";

interface PostCardProps {
  post: Post;
}

export default function PostCard({
  post,
}: PostCardProps) {
  return (
    <article className="post-card">
      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <small>Post ID: {post.id}</small>
    </article>
  );
}