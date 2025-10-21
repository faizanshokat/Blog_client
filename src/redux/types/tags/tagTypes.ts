// Main Entity
export interface Tag {
  id: string;
  name: string;
  slug: string;
  posts_count: number;
  created_at: Date | string;
  updated_at: Date | string;
}

// DTOs
export interface CreateTagDto {
  name: string;
  slug: string;
}

export interface UpdateTagDto {
  name?: string;
  slug?: string;
}

// API Response Types
export interface TagsApiResponse {
  data: Tag[];
  message?: string;
  statusCode?: number;
}

export interface TagApiResponse {
  data: Tag;
  message?: string;
  statusCode?: number;
}

export interface TagPostsApiResponse {
  data: Post[];
  message?: string;
  statusCode?: number;
}

// Related Entities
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

// Helper Types
export interface TagWithPosts extends Tag {
  posts?: Post[];
}

export interface TagCloud {
  tag: Tag;
  size: number;
  weight: number;
}

export interface PopularTag {
  tag: Tag;
  rank: number;
}