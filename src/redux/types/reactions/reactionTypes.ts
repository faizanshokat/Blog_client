// Enums
export enum ReactionType {
  LIKE = 'like',
  LOVE = 'love',
  HAHA = 'haha',
  WOW = 'wow',
  SAD = 'sad',
  ANGRY = 'angry',
}

export enum ReactableType {
  POST = 'post',
  COMMENT = 'comment',
  // Add other reactable types as needed
}

// Main Entity
export interface Reaction {
  id: string;
  user_id: string;
  reactable_type: string;
  reactable_id: string;
  type: ReactionType;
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
export interface CreateReactionDto {
  user_id: string;
  reactable_type: string;
  reactable_id: string;
  type?: ReactionType;
}

export interface UpdateReactionDto {
  user_id?: string;
  reactable_type?: string;
  reactable_id?: string;
  type?: ReactionType;
}

// API Response Types
export interface ReactionsApiResponse {
  data: Reaction[];
  message?: string;
  statusCode?: number;
}

export interface ReactionApiResponse {
  data: Reaction;
  message?: string;
  statusCode?: number;
}

// Helper Types
export interface ReactionCount {
  type: ReactionType;
  count: number;
}

export interface ReactionSummary {
  total: number;
  byType: Record<ReactionType, number>;
  hasUserReacted: boolean;
  userReaction?: Reaction;
}

export interface ReactionGroup {
  type: ReactionType;
  reactions: Reaction[];
  count: number;
}