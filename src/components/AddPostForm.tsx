
"use client";

import { useState } from "react";
import { postSchema } from "@/lib/schemas";
import type { NewPost } from "@/types";

interface AddPostFormProps {
  userId: number;
  onAddPost: (post: NewPost) => boolean;
}

export default function AddPostForm({
  userId,
  onAddPost,
}: AddPostFormProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const result = postSchema.safeParse({
      title,
      body,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    const didAddPost = onAddPost({
      userId,
      title: result.data.title,
      body: result.data.body,
    });

    if (!didAddPost) {
      setError("Unable to save post");
      return;
    }

    setTitle("");
    setBody("");
    setSuccess("Post added successfully!");
  }

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2>Add New Post</h2>

      <label htmlFor="title">Title</label>

      <input
        id="title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter post title"
      />

      <label htmlFor="body">Body</label>

      <textarea
        id="body"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Enter post content"
      />

      <button type="submit" className="primary-button">
        Add Post
      </button>

      {error && <p className="error">{error}</p>}

      {success && <p className="success">{success}</p>}
    </form>
  );
}