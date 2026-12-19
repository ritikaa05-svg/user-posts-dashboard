
import PostsDashboard from "@/components/PostDashboard";

interface UserPostsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function UserPostsPage({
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