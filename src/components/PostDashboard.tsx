
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { Post, NewPost } from "@/types";
import { getPostsByUser } from "@/lib/api";
import PostCard from "./PostCard";
import Pagination from "./Pagination";
import AddPostForm from "./AddPostForm";
import Link from "next/link";

interface PostsDashboardProps {
  userId: number;
}

const LOCAL_POSTS_EVENT = "user-posts-update";

function getStorageKey(userId: number) {
  return `user-posts-${userId}`;
}

function subscribeToLocalPosts(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LOCAL_POSTS_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LOCAL_POSTS_EVENT, onStoreChange);
  };
}

function parseStoredPosts(value: string): Post[] {
  try {
    const parsedValue: unknown = JSON.parse(value);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(
      (post): post is Post =>
        typeof post === "object" &&
        post !== null &&
        "id" in post &&
        typeof post.id === "number" &&
        "userId" in post &&
        typeof post.userId === "number" &&
        "title" in post &&
        typeof post.title === "string" &&
        "body" in post &&
        typeof post.body === "string"
    );
  } catch (error) {
    console.error("Failed to read saved posts", error);
    return [];
  }
}

export default function PostsDashboard({
  userId,
}: PostsDashboardProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [apiIsLoading, setApiIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 5;
  const getLocalPostsSnapshot = useCallback(
    () => window.localStorage.getItem(getStorageKey(userId)) ?? "[]",
    [userId]
  );
  const savedPostsJson = useSyncExternalStore(
    subscribeToLocalPosts,
    getLocalPostsSnapshot,
    () => "[]"
  );
  const localPosts = useMemo(
    () => parseStoredPosts(savedPostsJson),
    [savedPostsJson]
  );

  useEffect(() => {
    async function fetchPosts() {
      setApiIsLoading(true);
      setError("");

      try {
        const data = await getPostsByUser(userId);
        setPosts(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setApiIsLoading(false);
      }
    }

    fetchPosts();
  }, [userId]);

  function handleAddPost(newPost: NewPost): boolean {
    const createdPost: Post = {
      ...newPost,
      id: Date.now(),
    };

    const updatedPosts = [
      createdPost,
      ...localPosts,
    ];

    try {
      window.localStorage.setItem(
        getStorageKey(userId),
        JSON.stringify(updatedPosts)
      );
      window.dispatchEvent(new Event(LOCAL_POSTS_EVENT));
    } catch (storageError) {
      console.error("Failed to save post", storageError);
      return false;
    }

    setCurrentPage(1);
    return true;
  }

  const allPosts = [...localPosts, ...posts];

  const totalPages = Math.max(
    1,
    Math.ceil(allPosts.length / postsPerPage)
  );

  const startIndex = (currentPage - 1) * postsPerPage;

  const currentPosts = allPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  if (apiIsLoading) {
    return (
      <main className="container">
        <p>Loading posts...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <p className="error">{error}</p>
        <Link href="/">Back to Users</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <Link href="/">← Back to Users</Link>

      <h1>User {userId}&apos;s Posts</h1>

      <p>
        Total posts: {allPosts.length}
      </p>

      <div className="posts-list">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {allPosts.length === 0 && (
        <p>No posts available.</p>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <AddPostForm
        userId={userId}
        onAddPost={handleAddPost}
      />
    </main>
  );
}