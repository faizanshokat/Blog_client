// Main Entity
export interface Bookmark {
  id: string;
  user_id: string;
  post_id: string;
  created_at: Date | string;
  user?: User;
  post?: Post;
}

// Related Entities (minimal definitions)
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  // Add other user fields
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  user_id: string;
  category_id: string;
  status: string;
  featured_image?: string;
  views_count: number;
  likes_count: number;
  comments_count: number;
  published_at: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
  // Add other post fields
}

// DTOs
export interface CreateBookmarkDto {
  user_id: string;
  post_id: string;
}

// API Response Types
export interface BookmarksApiResponse {
  data: Bookmark[];
  message?: string;
  statusCode?: number;
}

export interface BookmarkApiResponse {
  data: Bookmark;
  message?: string;
  statusCode?: number;
}

// UI Helper Types
export interface BookmarkWithPost extends Bookmark {
  post: Post;
}

export interface BookmarkGroupByDate {
  date: string;
  bookmarks: Bookmark[];
}