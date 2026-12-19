
import type { User } from "@/types";
import UsersDashboard from "@/components/UserDashboard";
import { getUsers } from "@/lib/api";
import { cacheLife } from "next/cache";

async function loadUsers(): Promise<User[] | null> {
  try {
    return await getUsers();
  } catch (error) {
    console.error("Failed to load users", error);
    return null;
  }
}

export default async function HomePage() {
  "use cache";
  cacheLife("hours");

  const users = await loadUsers();

  if (!users) {
    return (
      <main className="container">
        <h1>User Dashboard</h1>
        <p>Something went wrong</p>
      </main>
    );
  }

  return <UsersDashboard users={users} />;
}