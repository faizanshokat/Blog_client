'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToggleReactionMutation, useGetReactionsByPostQuery } from '@/redux/api/reactions/reactionsApi';
import { useAppSelector } from '@/redux/hooks';
import { selectUserId } from '@/redux/selectors/auth/auth.selectors';
import toast from 'react-hot-toast';

interface PostInteractionsProps {
  postId: string;
  views?: number;
  initialLikes?: number;
  comments?: number;
  size?: 'sm' | 'md';
  showCommentButton?: boolean;
}

export function PostInteractions({ 
  postId,
  views = 0, 
  initialLikes = 0, 
  comments = 0,
  size = 'md',
  showCommentButton = true
}: PostInteractionsProps) {
  const router = useRouter();
  const userId = useAppSelector(selectUserId);
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  
  const { data: reactions = [] } = useGetReactionsByPostQuery(postId, {
    skip: !userId, // Only fetch reactions if user is logged in
  });
  const [toggleReaction, { isLoading: isTogglingReaction }] = useToggleReactionMutation();
  
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(initialLikes);
  const [userReactionId, setUserReactionId] = useState<string | undefined>();

  // Check if current user has liked this post
  useEffect(() => {
    if (reactions && userId) {
      const userReaction = reactions.find(
        (r) => r.user_id === userId && r.type === 'like'
      );
      setIsLiked(!!userReaction);
      setUserReactionId(userReaction?.id);
      
      // Update likes count based on actual reactions
      const likesFromReactions = reactions.filter((r) => r.type === 'like').length;
      setLikesCount(likesFromReactions);
    } else if (reactions) {
      // If no userId, still count the likes
      const likesFromReactions = reactions.filter((r) => r.type === 'like').length;
      setLikesCount(likesFromReactions);
    }
  }, [reactions, userId]);

  const handleLikeClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('[Like] Attempting to toggle like:', { userId, postId, isLiked, userReactionId });
    
    if (!userId) {
      console.error('[Like] No userId found');
      toast.error('Please login to like posts');
      return;
    }

    try {
      // Optimistic update
      setIsLiked(!isLiked);
      setLikesCount((prev) => isLiked ? prev - 1 : prev + 1);

      const result = await toggleReaction({
        userId,
        reactableId: postId,
        reactableType: 'post',
        reactionType: 'like',
        existingReactionId: userReactionId,
      }).unwrap();
      
      console.log('[Like] Like toggled successfully:', result);

    } catch (err) {
      // Revert optimistic update on error
      setIsLiked(isLiked);
      setLikesCount((prev) => isLiked ? prev + 1 : prev - 1);
      console.error('[Like] Failed to toggle reaction:', err);
      const error = err as { data?: { message?: string }; message?: string };
      const errorMessage = error?.data?.message || error?.message || 'Failed to update reaction';
      toast.error(errorMessage);
    }
  };

  const handleCommentClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/posts/${postId}#comments`);
  };

  return (
    <div className={`flex items-center gap-4 ${textSize}`}>
      {/* Views - Read only */}
      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
        <svg
          className={iconSize}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
        </svg>
        <span>{views.toLocaleString()}</span>
      </div>

      {/* Likes - Interactive */}
      <button
        onClick={handleLikeClick}
        disabled={isTogglingReaction}
        className={`flex items-center gap-1.5 transition-colors ${
          isLiked
            ? 'text-red-600 dark:text-red-400'
            : 'text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400'
        } ${isTogglingReaction ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        aria-label={isLiked ? 'Unlike post' : 'Like post'}
      >
        <svg
          className={`${iconSize} transition-all ${isLiked ? 'fill-current' : ''}`}
          fill={isLiked ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
        <span className="font-medium">{likesCount}</span>
      </button>

      {/* Comments - Interactive */}
      {showCommentButton && (
        <button
          onClick={handleCommentClick}
          className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          aria-label="View comments"
        >
          <svg
            className={iconSize}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <span>{comments.toLocaleString()}</span>
        </button>
      )}
    </div>
  );
}
