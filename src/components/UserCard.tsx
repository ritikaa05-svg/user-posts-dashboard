
import type { User } from "@/types";
import Link from "next/link";

interface UserCardProps {
  user: User;
}

export default function UserCard({
  user,
}: UserCardProps) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Company:</strong> {user.company.name}
      </p>

      <Link href={`/users/${user.id}`}>
        <button className="primary-button">
          View Posts
        </button>
      </Link>
    </div>
  );
}