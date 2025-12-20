import type { Item, User } from "./types";
import { PlaceHolderImages } from "./placeholder-images";

export const mockUsers: User[] = [
  { id: "user-1", name: "Alice", email: "alice@example.com", avatarUrl: "https://i.pravatar.cc/150?u=alice" },
  { id: "user-2", name: "Bob", email: "bob@example.com", avatarUrl: "https://i.pravatar.cc/150?u=bob" },
];

export const mockItems: Item[] = [
  {
    id: "1",
    title: "Lost Black Wallet",
    description: "A black leather wallet containing various cards and a small amount of cash. Lost somewhere near the central park.",
    category: "personal",
    status: "lost",
    date: new Date("2024-05-10"),
    images: [PlaceHolderImages[0].imageUrl, PlaceHolderImages[6].imageUrl],
    location: { lat: 40.7128, lng: -74.0060 }, // New York City
    userId: "user-1",
  },
  {
    id: "2",
    title: "Found keys on a silver keyring",
    description: "Found a set of keys on a silver keyring with a small bottle opener attached. Found on the subway, line A.",
    category: "personal",
    status: "found",
    date: new Date("2024-05-12"),
    images: [PlaceHolderImages[1].imageUrl],
    location: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
    userId: "user-2",
  },
  {
    id: "3",
    title: "iPhone 13 with cracked screen",
    description: "Lost my iPhone 13, it has a notable crack on the top left corner of the screen. The case is clear.",
    category: "electronics",
    status: "lost",
    date: new Date("2024-05-15"),
    images: [PlaceHolderImages[2].imageUrl],
    location: { lat: 41.8781, lng: -87.6298 }, // Chicago
    userId: "user-2",
  },
  {
    id: "4",
    title: "Found Blue Umbrella",
    description: "A large blue umbrella was left on a bench in Millennium Park. It's in good condition.",
    category: "other",
    status: "found",
    date: new Date("2024-05-18"),
    images: [PlaceHolderImages[3].imageUrl],
    location: { lat: 29.7604, lng: -95.3698 }, // Houston
    userId: "user-1",
  },
  {
    id: "5",
    title: "Lost Teddy Bear",
    description: "My daughter lost her favorite teddy bear. It's brown with a red ribbon. Last seen at the children's museum.",
    category: "other",
    status: "lost",
    date: new Date("2024-05-20"),
    images: [PlaceHolderImages[4].imageUrl],
    location: { lat: 39.9526, lng: -75.1652 }, // Philadelphia
    userId: "user-1",
  },
  {
    id: "6",
    title: "Found Ray-Ban Sunglasses",
    description: "Found a pair of Ray-Ban Wayfarer sunglasses on a table at a coffee shop on Main St.",
    category: "personal",
    status: "resolved",
    date: new Date("2024-05-01"),
    images: [PlaceHolderImages[5].imageUrl],
    location: { lat: 33.4484, lng: -112.0740 }, // Phoenix
    userId: "user-2",
  },
];
