'use client';

import React, { useState } from 'react';
import { CommentForm } from './CommentForm';
import { ConfirmDialog } from '@/components/posts/ConfirmDialog';
import type { Comment } from '@/redux/types/posts/postTypes';
import { formatRelativeDate } from '@/utils/formatDate';
import { useAppSelector } from '@/redux/hooks';
import { selectUserId } from '@/redux/selectors/auth/auth.selectors';

interface CommentItemProps {
  comment: Comment;
  onEdit?: (commentId: string, content: string) => Promise<void>;
  onDelete?: (commentId: string) => Promise<void>;
  onReply?: (commentId: string, content: string) => Promise<void>;
  showReplies?: boolean;
  repliesCount?: number;
  onToggleReplies?: (commentId: string) => void;
  children?: React.ReactNode; // For displaying replies
}

export function CommentItem({
  comment,
  onEdit,
  onDelete,
  onReply,
  showReplies = false,
  repliesCount = 0,
  onToggleReplies,
  children,
}: CommentItemProps) {
  const currentUserId = useAppSelector(selectUserId);
  const [isEditing, setIsEditing] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const isOwner = currentUserId === comment.user_id;

  const handleEdit = async (content: string) => {
    if (!onEdit) return;
    
    setLoading(true);
    try {
      await onEdit(comment.id, content);
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    
    setLoading(true);
    try {
      await onDelete(comment.id);
      setShowDeleteDialog(false);
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async (content: string) => {
    if (!onReply) return;
    
    setLoading(true);
    try {
      await onReply(comment.id, content);
      setIsReplying(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        {/* User Avatar */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-gray-600">
              {comment.user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
        </div>

        {/* Comment Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm text-gray-900">
                  {comment.user?.name || 'Anonymous'}
                </span>
                <span className="text-xs text-gray-500">
                  {formatRelativeDate(comment.created_at)}
                </span>
              </div>

              {/* Actions for owner */}
              {isOwner && !isEditing && (
                <div className="flex gap-1">
                  {onEdit && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-xs text-gray-600 hover:text-blue-600 px-2 py-1"
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => setShowDeleteDialog(true)}
                      className="text-xs text-gray-600 hover:text-red-600 px-2 py-1"
                    >
                      Delete
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Comment Text or Edit Form */}
            {isEditing ? (
              <CommentForm
                onSubmit={handleEdit}
                onCancel={() => setIsEditing(false)}
                initialValue={comment.content}
                submitLabel="Save"
                loading={loading}
              />
            ) : (
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {comment.content}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          {!isEditing && (
            <div className="flex items-center gap-4 mt-2 text-xs">
              {onReply && (
                <button
                  onClick={() => setIsReplying(!isReplying)}
                  className="text-gray-600 hover:text-blue-600 font-medium"
                >
                  Reply
                </button>
              )}

              {repliesCount > 0 && onToggleReplies && (
                <button
                  onClick={() => onToggleReplies(comment.id)}
                  className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1"
                >
                  <svg
                    className={`w-3 h-3 transition-transform ${showReplies ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                  {repliesCount} {repliesCount === 1 ? 'reply' : 'replies'}
                </button>
              )}
            </div>
          )}

          {/* Reply Form */}
          {isReplying && (
            <div className="mt-3">
              <CommentForm
                onSubmit={handleReply}
                onCancel={() => setIsReplying(false)}
                placeholder="Write a reply..."
                submitLabel="Reply"
                loading={loading}
              />
            </div>
          )}

          {/* Replies */}
          {showReplies && children && (
            <div className="mt-3 space-y-3">
              {children}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Delete Comment"
        message="Are you sure you want to delete this comment? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
        loading={loading}
      />
    </div>
  );
}
