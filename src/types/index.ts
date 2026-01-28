export interface Activity {
  id: string;
  title: string;
  emoji?: string;
  createdAt: Date;
}

export interface MediaItem {
  type: 'image' | 'video';
  data: string; // base64 or object URL
}

export interface JourneyLog {
  id: string;
  activityId: string;
  title: string;
  reflection: string;
  satisfactionLevel: number; // 1-10
  media: MediaItem[];
  createdAt: Date;
}

export interface WishlistItem {
  id: string;
  activityId: string;
  title: string;
  notes: string;
  createdAt: Date;
}
