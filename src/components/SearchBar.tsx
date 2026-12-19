
"use client";

interface SearchBarProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

export default function SearchBar({
  searchTerm,
  onSearch,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search users by name or email..."
      value={searchTerm}
      onChange={(event) => onSearch(event.target.value)}
      className="search-input"
    />
  );
}
