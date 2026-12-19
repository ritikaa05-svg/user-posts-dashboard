
import { Suspense } from "react";
import PostsDashboard from "@/components/PostDashboard";

interface UserPostsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function UserPosts({
  params,
}: UserPostsPageProps) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId < 1 || userId > 10) {
    return (
      <main className="container">
        <h1>Invalid User ID</h1>
        <p>Please select a valid user.</p>
      </main>
    );
  }

  return <PostsDashboard userId={userId} />;
}

export default function UserPostsPage({
  params,
}: UserPostsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="container">
          <p>Loading posts...</p>
        </main>
      }
    >
      <UserPosts params={params} />
    </Suspense>
  );
}