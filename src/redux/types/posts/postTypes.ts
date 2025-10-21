// Enums
export enum PostStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

// Main Entities
export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  user_id: string;
  category_id: string;
  status: PostStatus;
  featured_image?: string;
  views_count: number;
  likes_count: number;
  comments_count: number;
  published_at: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
  user?: User;
  category?: Category;
  comments?: Comment[];
  media?: PostMedia[];
  tags?: PostTag[];
  reactions?: Reaction[];
}

// Related Entities (minimal definitions - expand based on your actual entities)
export interface User {
  id: string;
  name: string;
  email: string;
  // Add other user fields
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  // Add other category fields
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: Date | string;
  updated_at: Date | string;
  user?: User;
  replies?: CommentReply[];
  replies_count?: number;
}

export interface CommentReply {
  id: string;
  comment_id: string;
  user_id: string;
  content: string;
  created_at: Date | string;
  updated_at: Date | string;
  user?: User;
}

export interface PostMedia {
  id: string;
  post_id: string;
  media_url: string;
  media_type: string;
  created_at: Date | string;
  // Add other media fields
}

export interface PostTag {
  id: string;
  post_id: string;
  tag_id: string;
  created_at: Date | string;
  // Add other tag fields
}

export interface Reaction {
  id: string;
  post_id: string;
  user_id: string;
  reaction_type: string;
  created_at: Date | string;
  // Add other reaction fields
}

// DTOs
export interface CreatePostDto {
  title: string;
  slug: string;
  content: string;
  user_id: string;
  category_id: string;
  status?: PostStatus;
  featured_image?: string;
  published_at?: string;
}

export interface UpdatePostDto {
  title?: string;
  slug?: string;
  content?: string;
  user_id?: string;
  category_id?: string;
  status?: PostStatus;
  featured_image?: string;
  published_at?: string;
}

// Query Filters
export interface PostFilters {
  categoryId?: string;
  userId?: string;
}

// API Response Types
export interface PostsApiResponse {
  data: Post[];
  message?: string;
  statusCode?: number;
}

export interface PostApiResponse {
  data: Post;
  message?: string;
  statusCode?: number;
}

export interface PostCommentsApiResponse {
  data: Comment[];
  message?: string;
  statusCode?: number;
}

export interface PostMediaApiResponse {
  data: PostMedia[];
  message?: string;
  statusCode?: number;
}

export interface PostTagsApiResponse {
  data: PostTag[];
  message?: string;
  statusCode?: number;
}

export interface PostReactionsApiResponse {
  data: Reaction[];
  message?: string;
  statusCode?: number;
}
