
import type { PlaceHolderImages } from "./placeholder-images";
import type { User as FirebaseUser } from 'firebase/auth';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  points: number;
};

export type ItemCategory = "electronics" | "personal" | "clothing" | "other";
export type ItemStatus = "lost" | "found" | "resolved";

export type Item = {
  id: string;
  title: string;
  description: string;
  category: ItemCategory;
  status: ItemStatus;
  date: Date;
  imageUrls: string[];
  location: {
    lat: number;
    lng: number;
  };
  latitude: number;
  longitude: number;
  userId: string;
  userName: string;
  contact: string;
  userAvatarUrl?: string;
  user?: User;
};

export type { FirebaseUser };
