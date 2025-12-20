
import type { Item, User } from "./types";
import { PlaceHolderImages } from "./placeholder-images";

export const mockUsers: User[] = [
  { id: "user-1", name: "Alice", email: "alice@example.com", avatarUrl: "https://i.pravatar.cc/150?u=alice", points: 0 },
  { id: "user-2", name: "Bob", email: "bob@example.com", avatarUrl: "https://i.pravatar.cc/150?u=bob", points: 0 },
];

export const mockItems: Item[] = [];
