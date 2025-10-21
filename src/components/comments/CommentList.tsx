'use client';

import React, { useState } from 'react';
import { CommentItem } from './CommentItem';
import { CommentForm } from './CommentForm';
import { useGetPostCommentsQuery } from '@/redux/api/posts/postsApi';
import {
  useCreateCommentReplyMutation,
  useUpdateCommentReplyMutation,
  useDeleteCommentReplyMutation,
  useGetRepliesByCommentQuery,
} from '@/redux/api/commentReplies/commentRepliesApi';
import type { Comment, CommentReply } from '@/redux/types/posts/postTypes';
import { useAppSelector } from '@/redux/hooks';
import { selectUserId } from '@/redux/selectors/auth/auth.selectors';
import toast from 'react-hot-toast';

interface CommentListProps {
  postId: string;
  onCreateComment: (content: string) => Promise<void>;
  onUpdateComment: (commentId: string, content: string) => Promise<void>;
  onDeleteComment: (commentId: string) => Promise<void>;
}

export function CommentList({
  postId,
  onCreateComment,
  onUpdateComment,
  onDeleteComment,
}: CommentListProps) {
  const userId = useAppSelector(selectUserId);
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  // Fetch comments for the post
  const { data: comments = [], isLoading: commentsLoading } = useGetPostCommentsQuery(postId);

  // Reply mutations
  const [createReply] = useCreateCommentReplyMutation();
  const [updateReply] = useUpdateCommentReplyMutation();
  const [deleteReply] = useDeleteCommentReplyMutation();

  const toggleReplies = (commentId: string) => {
    const newExpanded = new Set(expandedComments);
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId);
    } else {
      newExpanded.add(commentId);
    }
    setExpandedComments(newExpanded);
  };

  const handleCreateComment = async (content: string) => {
    setLoading(true);
    try {
      await onCreateComment(content);
      toast.success('Comment posted successfully');
    } catch (error) {
      toast.error('Failed to post comment');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateComment = async (commentId: string, content: string) => {
    try {
      await onUpdateComment(commentId, content);
      toast.success('Comment updated successfully');
    } catch (error) {
      toast.error('Failed to update comment');
      throw error;
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await onDeleteComment(commentId);
      toast.success('Comment deleted successfully');
    } catch (error) {
      toast.error('Failed to delete comment');
      throw error;
    }
  };

  const handleCreateReply = async (commentId: string, content: string) => {
    if (!userId) {
      toast.error('You must be logged in to reply');
      return;
    }

    try {
      await createReply({
        comment_id: commentId,
        user_id: userId,
        content,
      }).unwrap();
      toast.success('Reply posted successfully');
      
      // Expand the comment to show the new reply
      setExpandedComments(new Set(expandedComments).add(commentId));
    } catch (error) {
      toast.error('Failed to post reply');
      throw error;
    }
  };

  const handleUpdateReply = async (replyId: string, content: string) => {
    try {
      await updateReply({
        id: replyId,
        data: { content },
      }).unwrap();
      toast.success('Reply updated successfully');
    } catch (error) {
      toast.error('Failed to update reply');
      throw error;
    }
  };

  const handleDeleteReply = async (replyId: string) => {
    try {
      await deleteReply(replyId).unwrap();
      toast.success('Reply deleted successfully');
    } catch (error) {
      toast.error('Failed to delete reply');
      throw error;
    }
  };

  if (commentsLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse flex gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-16 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Comment Form */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Comments ({comments.length})
        </h3>
        <CommentForm
          onSubmit={handleCreateComment}
          placeholder="Write a comment..."
          submitLabel="Post Comment"
          loading={loading}
        />
      </div>

      {/* Comments List */}
      {comments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No comments yet. Be the first to comment!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <CommentWithReplies
              key={comment.id}
              comment={comment}
              isExpanded={expandedComments.has(comment.id)}
              onToggleReplies={toggleReplies}
              onUpdateComment={handleUpdateComment}
              onDeleteComment={handleDeleteComment}
              onCreateReply={handleCreateReply}
              onUpdateReply={handleUpdateReply}
              onDeleteReply={handleDeleteReply}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Component to handle comment with its replies
interface CommentWithRepliesProps {
  comment: Comment;
  isExpanded: boolean;
  onToggleReplies: (commentId: string) => void;
  onUpdateComment: (commentId: string, content: string) => Promise<void>;
  onDeleteComment: (commentId: string) => Promise<void>;
  onCreateReply: (commentId: string, content: string) => Promise<void>;
  onUpdateReply: (replyId: string, content: string) => Promise<void>;
  onDeleteReply: (replyId: string) => Promise<void>;
}

function CommentWithReplies({
  comment,
  isExpanded,
  onToggleReplies,
  onUpdateComment,
  onDeleteComment,
  onCreateReply,
  onUpdateReply,
  onDeleteReply,
}: CommentWithRepliesProps) {
  const { data: replies = [], isLoading: repliesLoading } = useGetRepliesByCommentQuery(
    comment.id,
    { skip: !isExpanded }
  );

  return (
    <CommentItem
      comment={comment}
      onEdit={onUpdateComment}
      onDelete={onDeleteComment}
      onReply={onCreateReply}
      showReplies={isExpanded}
      repliesCount={comment.replies_count || replies.length}
      onToggleReplies={onToggleReplies}
    >
      {repliesLoading ? (
        <div className="space-y-3">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="animate-pulse flex gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-1/4" />
                <div className="h-12 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        replies.map((reply) => (
          <ReplyItem
            key={reply.id}
            reply={reply}
            onEdit={onUpdateReply}
            onDelete={onDeleteReply}
          />
        ))
      )}
    </CommentItem>
  );
}

// Component for displaying a reply
interface ReplyItemProps {
  reply: CommentReply;
  onEdit: (replyId: string, content: string) => Promise<void>;
  onDelete: (replyId: string) => Promise<void>;
}

function ReplyItem({ reply, onEdit, onDelete }: ReplyItemProps) {
  const currentUserId = useAppSelector(selectUserId);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false); // Add this state

  const isOwner = currentUserId === reply.user_id;

  const handleEdit = async (content: string) => {
    setLoading(true);
    try {
      await onEdit(reply.id, content);
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await onDelete(reply.id);
      setShowDeleteDialog(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-xs font-medium text-gray-600">
            {reply.user?.name?.charAt(0).toUpperCase() || 'U'}
          </span>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm text-gray-900">
                {reply.user?.name || 'Anonymous'}
              </span>
              <span className="text-xs text-gray-500">
                {new Date(reply.created_at).toLocaleDateString()}
              </span>
            </div>

            {isOwner && !isEditing && (
              <div className="flex gap-1">
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-xs text-gray-600 hover:text-blue-600 px-2 py-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => setShowDeleteDialog(true)} // Changed this line
                  className="text-xs text-gray-600 hover:text-red-600 px-2 py-1"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          {isEditing ? (
            <CommentForm
              onSubmit={handleEdit}
              onCancel={() => setIsEditing(false)}
              initialValue={reply.content}
              submitLabel="Save"
              loading={loading}
            />
          ) : (
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {reply.content}
            </p>
          )}
        </div>
      </div>

      {/* Add delete confirmation dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Delete Reply</h3>
            <p className="mb-4">Are you sure you want to delete this reply?</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteDialog(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

