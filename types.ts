export type VerificationStatus = 'pending' | 'verified' | 'rejected' | 'unverified';

export interface Artist {
  id: string;
  name: string;
  category: string;
  genres: string[];
  priceRange: string;
  rating: number;
  reviewCount: number;
  location: string;
  image: string;
  bio: string;
  verificationStatus: VerificationStatus;
}

export interface Booking {
  id: string;
  artistId: string;
  artistName: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  eventName: string;
}

export interface Stat {
  name: string;
  value: string | number;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
}

export enum UserRole {
  GUEST,
  ARTIST,
  HOST,
  ADMIN
}