export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  promptCount: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinedDate: string;
}

export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  visibility: "public" | "private";
  isFavorite: boolean;
  createdAt: string;
  author: string;
}
