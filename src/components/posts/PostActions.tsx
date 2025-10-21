import React from 'react';
import { Button } from '@/components/ui/Button';
import { PostStatus } from '@/redux/types/posts/postTypes';

interface PostActionsProps {
  postId: string;
  status: PostStatus;
  onEdit?: () => void;
  onDelete?: () => void;
  onPublish?: () => void;
  onUnpublish?: () => void;
  loading?: boolean;
}

export function PostActions({
  status,
  onEdit,
  onDelete,
  onPublish,
  onUnpublish,
  loading = false,
}: PostActionsProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Edit Button */}
      {onEdit && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onEdit}
          disabled={loading}
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </Button>
      )}

      {/* Publish/Unpublish Button */}
      {status === PostStatus.DRAFT && onPublish && (
        <Button
          variant="primary"
          size="sm"
          onClick={onPublish}
          loading={loading}
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Publish
        </Button>
      )}

      {status === PostStatus.PUBLISHED && onUnpublish && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onUnpublish}
          loading={loading}
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          Unpublish
        </Button>
      )}

      {/* Delete Button */}
      {onDelete && (
        <Button
          variant="danger"
          size="sm"
          onClick={onDelete}
          disabled={loading}
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Delete
        </Button>
      )}
    </div>
  );
}
