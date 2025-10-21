import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './../../store';
import type { User, Notification, Post, Draft, Bookmark, Follower, UserProfile, Following } from '../../types/users/userTypes';

// Base selectors
export const selectUserState = (state: RootState) => state.user;

// Simple selectors
export const selectUsers = (state: RootState) => state.user.users;
export const selectSelectedUser = (state: RootState) => state.user.selectedUser;
export const selectUserProfile = (state: RootState) => state.user.userProfile;
export const selectUserPosts = (state: RootState) => state.user.userPosts;
export const selectUserDrafts = (state: RootState) => state.user.userDrafts;
export const selectUserBookmarks = (state: RootState) => state.user.userBookmarks;
export const selectUserFollowers = (state: RootState) => state.user.userFollowers;
export const selectUserFollowing = (state: RootState) => state.user.userFollowing;
export const selectUserNotifications = (state: RootState) => state.user.userNotifications;
export const selectUserLoading = (state: RootState) => state.user.loading;
export const selectUserError = (state: RootState) => state.user.error;
export const selectUploadingProfilePicture = (state: RootState) => state.user.uploadingProfilePicture;

// Memoized selectors
export const selectUsersCount = createSelector(
  [selectUsers],
  (users) => users.length
);

export const selectActiveUsers = createSelector(
  [selectUsers],
  (users: User[]) => users.filter((user: User) => user.status === 'active')
);

export const selectInactiveUsers = createSelector(
  [selectUsers],
  (users: User[]) => users.filter((user: User) => user.status === 'inactive')
);

export const selectBannedUsers = createSelector(
  [selectUsers],
  (users: User[]) => users.filter((user: User) => user.status === 'banned')
);

// Get user by ID
export const selectUserById = (userId: string) =>
  createSelector([selectUsers], (users: User[]) =>
    users.find((user: User) => user.id === userId)
  );

// User profile selectors
export const selectUserFullName = createSelector(
  [selectUserProfile],
  (profile: UserProfile | null) => {
    if (!profile) return null;
    if (profile.first_name && profile.last_name) {
      return `${profile.first_name} ${profile.last_name}`;
    }
    return profile.first_name || profile.last_name || null;
  }
);

export const selectUserProfilePictureUrl = createSelector(
  [selectUserProfile],
  (profile: UserProfile | null) => {
    if (!profile?.profile_picture) return null;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    return `${baseUrl}/uploads/profile-pictures/${profile.profile_picture}`;
  }
);

export const selectHasUserProfile = createSelector(
  [selectUserProfile],
  (profile: UserProfile | null) => profile !== null
);

// Posts selectors
export const selectUserPostsCount = createSelector(
  [selectUserPosts],
  (posts: Post[]) => posts.length
);

export const selectPublishedPosts = createSelector(
  [selectUserPosts],
  (posts: Post[]) => posts.filter((post: Post) => post.status === 'published')
);

export const selectDraftPosts = createSelector(
  [selectUserPosts],
  (posts: Post[]) => posts.filter((post: Post) => post.status === 'draft')
);

// Drafts selectors
export const selectUserDraftsCount = createSelector(
  [selectUserDrafts],
  (drafts: Draft[]) => drafts.length
);

// Bookmarks selectors
export const selectUserBookmarksCount = createSelector(
  [selectUserBookmarks],
  (bookmarks: Bookmark[]) => bookmarks.length
);

export const selectBookmarkedPostIds = createSelector(
  [selectUserBookmarks],
  (bookmarks: Bookmark[]) => bookmarks.map((bookmark: Bookmark) => bookmark.post_id)
);

export const isPostBookmarked = (postId: string) =>
  createSelector([selectBookmarkedPostIds], (bookmarkedIds: string[]) =>
    bookmarkedIds.includes(postId)
  );

// Followers selectors
export const selectUserFollowersCount = createSelector(
  [selectUserFollowers],
  (followers: Follower[]) => followers.length
);

export const selectFollowerIds = createSelector(
  [selectUserFollowers],
  (followers: Follower[]) => followers.map((follower: Follower) => follower.follower_id)
);

// Following selectors
export const selectFollowingAuthorsCount = createSelector(
  [selectUserFollowing],
  (following: Following | null) => following?.authors?.length || 0
);

export const selectFollowingCategoriesCount = createSelector(
  [selectUserFollowing],
  (following: Following | null) => following?.categories?.length || 0
);

export const selectTotalFollowingCount = createSelector(
  [selectFollowingAuthorsCount, selectFollowingCategoriesCount],
  (authorsCount: number, categoriesCount: number) => authorsCount + categoriesCount
);

export const selectFollowingAuthorIds = createSelector(
  [selectUserFollowing],
  (following: Following | null) => following?.authors?.map((author) => author.followed.id) || []
);

export const selectFollowingCategoryIds = createSelector(
  [selectUserFollowing],
  (following: Following | null) => following?.categories?.map((cat) => cat.followed.id) || []
);

export const isFollowingAuthor = (authorId: string) =>
  createSelector([selectFollowingAuthorIds], (followingIds: string[]) =>
    followingIds.includes(authorId)
  );

export const isFollowingCategory = (categoryId: string) =>
  createSelector([selectFollowingCategoryIds], (followingIds: string[]) =>
    followingIds.includes(categoryId)
  );

// Notifications selectors
export const selectUserNotificationsCount = createSelector(
  [selectUserNotifications],
  (notifications: Notification[]) => notifications.length
);

export const selectUnreadNotifications = createSelector(
  [selectUserNotifications],
  (notifications: Notification[]) => notifications.filter((n: Notification) => !n.isRead)
);

export const selectUnreadNotificationsCount = createSelector(
  [selectUnreadNotifications],
  (unreadNotifications: Notification[]) => unreadNotifications.length
);

export const selectHasUnreadNotifications = createSelector(
  [selectUnreadNotificationsCount],
  (count: number) => count > 0
);

export const selectNotificationsByType = (type: string) =>
  createSelector([selectUserNotifications], (notifications: Notification[]) =>
    notifications.filter((n: Notification) => n.type === type)
  );

// Combined user stats
export const selectUserStats = createSelector(
  [
    selectUserProfile,
    selectUserPostsCount,
    selectUserFollowersCount,
    selectTotalFollowingCount,
  ],
  (profile: UserProfile | null, postsCount: number, followersCount: number, followingCount: number) => ({
    postsCount: profile?.posts_count || postsCount,
    followersCount: profile?.followers_count || followersCount,
    followingCount: profile?.following_count || followingCount,
  })
);

// User search/filter
export const selectUsersByRole = (role: string) =>
  createSelector([selectUsers], (users: User[]) =>
    users.filter((user: User) => user.role === role)
  );

export const selectUsersByStatus = (status: string) =>
  createSelector([selectUsers], (users: User[]) =>
    users.filter((user: User) => user.status === status)
  );

export const searchUsersByUsername = (searchTerm: string) =>
  createSelector([selectUsers], (users: User[]) =>
    users.filter((user: User) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

export const searchUsersByEmail = (searchTerm: string) =>
  createSelector([selectUsers], (users: User[]) =>
    users.filter((user: User) =>
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

// Check if current data is loading
export const selectIsUserDataLoading = createSelector(
  [selectUserLoading, selectUploadingProfilePicture],
  (loading: boolean, uploading: boolean) => loading || uploading
);

// Error state
export const selectHasUserError = createSelector(
  [selectUserError],
  (error: string | null) => error !== null
);