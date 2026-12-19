
"use client";

import { useState } from "react";
import type { User } from "@/types";
import SearchBar from "./SearchBar";
import UserCard from "./UserCard";

interface UsersDashboardProps {
  users: User[];
}

export default function UsersDashboard({
  users,
}: UsersDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter((user) => {
    const name = user.name.toLowerCase();
    const email = user.email.toLowerCase();
    const search = searchTerm.toLowerCase();

    return (
      name.includes(search) ||
      email.includes(search)
    );
  });

  return (
    <main className="container">
      <h1>User Dashboard</h1>

      <p>Manage users and explore their posts.</p>

      <SearchBar
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />

      <div className="user-grid">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p>No users found.</p>
      )}
    </main>
  );
}