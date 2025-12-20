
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
    location: { lat: 17.781380199, lng: 83.3802991 }, // Near Hospital
    userId: "user-1",
  },
  {
    id: "2",
    title: "Found keys on a silver keyring",
    description: "Found a set of keys on a silver keyring with a small bottle opener attached. Found near the cricket stadium.",
    category: "personal",
    status: "found",
    date: new Date("2024-05-12"),
    images: [PlaceHolderImages[1].imageUrl],
    location: { lat: 17.782180199, lng: 83.3821991 }, // Near Cricket Stadium
    userId: "user-2",
  },
  {
    id: "3",
    title: "iPhone 13 with cracked screen",
    description: "Lost my iPhone 13, it has a notable crack on the top left corner of the screen. The case is clear. Last seen near Yendada Road.",
    category: "electronics",
    status: "lost",
    date: new Date("2024-05-15"),
    images: [PlaceHolderImages[2].imageUrl],
    location: { lat: 17.781780199, lng: 83.3803991 }, // On Yendada Road
    userId: "user-2",
  },
  {
    id: "4",
    title: "Found Blue Umbrella",
    description: "A large blue umbrella was left on a bench in the park near the medical college.",
    category: "other",
    status: "found",
    date: new Date("2024-05-18"),
    images: [PlaceHolderImages[3].imageUrl],
    location: { lat: 17.782780199, lng: 83.3797991 }, // Near Medical College
    userId: "user-1",
  },
  {
    id: "5",
    title: "Lost Teddy Bear",
    description: "My daughter lost her favorite teddy bear. It's brown with a red ribbon. Last seen near the library.",
    category: "other",
    status: "lost",
    date: new Date("2024-05-20"),
    images: [PlaceHolderImages[4].imageUrl],
    location: { lat: 17.783480199, lng: 83.3808991 }, // Near Library/Admin buildings
    userId: "user-1",
  },
  {
    id: "6",
    title: "Found Ray-Ban Sunglasses",
    description: "Found a pair of Ray-Ban Wayfarer sunglasses on a table at a coffee shop on campus.",
    category: "personal",
    status: "resolved",
    date: new Date("2024-05-01"),
    images: [PlaceHolderImages[5].imageUrl],
    location: { lat: 17.780780199, lng: 83.3816991 }, // South end of campus
    userId: "user-2",
  },
];



