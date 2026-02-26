
export type AppView = 
  | 'landing' 
  | 'login' 
  | 'onboarding' 
  | 'dashboard' 
  | 'explore' 
  | 'messages' 
  | 'my-trips' 
  | 'create-trip' 
  | 'profile' 
  | 'trip-details' 
  | 'settings' 
  | 'activity' 
  | 'review';

export interface User {
  id: string;
  name: string;
  avatar: string;
  location: string;
  verified: boolean;
  bio: string;
  role?: string;
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  dates: string;
  image: string;
  type: 'Solo' | 'Group' | 'Draft';
  status: 'Planning' | 'Live' | 'Completed';
  partners?: User[];
  description: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  image?: string;
  isMe?: boolean;
}

export interface Notification {
  id: string;
  user: User;
  type: 'request' | 'like' | 'comment' | 'update' | 'system';
  content: string;
  time: string;
  isNew: boolean;
  tripName?: string;
}
