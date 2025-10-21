// Types for User Module

export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BANNED = "banned",
}

export enum Role {
  USER = "user",
  ADMIN = "admin",
  MODERATOR = "moderator",
  SUPER_ADMIN = "super_admin",
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  role_id?: string;
  status: UserStatus;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  first_name?: string;
  last_name?: string;
  bio?: string;
  avatar?: string;
  profile_picture?: string;
  phone?: string;
  location?: string;
  website_url?: string;
  company?: string;
  job_title?: string;
  posts_count: number;
  followers_count: number;
  following_count: number;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface Comment {
  id: string;
  content: string;
  user_id: string;
  post_id: string;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  user_id: string;
  category_id?: string;
  status: string;
  created_at: string;
  updated_at: string;
  category?: Category;
  comments?: Comment[];
  reactions?: [];
}

export interface Draft {
  id: string;
  title: string;
  content: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  post_id: string;
  created_at: string;
  post?: Post;
}

export interface Follower {
  id: string;
  author_id: string;
  follower_id: string;
  created_at: string;
  follower?: User;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface CategoryFollow {
  id: string;
  type: "category";
  followed: Category;
  createdAt: string;
}

export interface AuthorFollow {
  id: string;
  type: "author";
  followed: User;
  createdAt: string;
}

export interface Following {
  categories: CategoryFollow[];
  authors: AuthorFollow[];
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  data?: string;
}

// Request DTOs
export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
  role?: string;
  role_id?: string;
  status?: UserStatus;
}

export interface UpdateUserDto {
  username?: string;
  email?: string;
  password?: string;
  role?: string;
  role_id?: string;
  status?: UserStatus;
}

export interface CreateUserProfileDto {
  user_id?: string;
  first_name?: string;
  last_name?: string;
  bio?: string;
  avatar?: string;
  profile_picture?: string;
  phone?: string;
  location?: string;
  website_url?: string;
  company?: string;
  job_title?: string;
}

export interface UpdateUserProfileDto {
  first_name?: string;
  last_name?: string;
  bio?: string;
  avatar?: string;
  phone?: string;
  location?: string;
  website_url?: string;
  company?: string;
  job_title?: string;
}

// State Types
export interface UserState {
  users: User[];
  selectedUser: User | null;
  userProfile: UserProfile | null;
  userPosts: Post[];
  userDrafts: Draft[];
  userBookmarks: Bookmark[];
  userFollowers: Follower[];
  userFollowing: Following | null;
  userNotifications: Notification[];
  loading: boolean;
  error: string | null;
  uploadingProfilePicture: boolean;
}
