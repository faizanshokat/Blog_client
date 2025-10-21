"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  useGetPostByIdQuery,
  useDeletePostMutation,
} from "@/redux/api/posts/postsApi";
import {
  useCreateCommentMutation,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} from "@/redux/api/comments/commentsApi";
import { PostStatus as PostStatusBadge } from "@/components/posts/PostStatus";
import { PostInteractions } from "@/components/posts/PostInteractions";
import { PostActions } from "@/components/posts/PostActions";
import { ConfirmDialog } from "@/components/posts/ConfirmDialog";
import { CommentList } from "@/components/comments/CommentList";
import { Badge } from "@/components/ui/Badge";
import { formatDate, formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";
import { useAppSelector } from "@/redux/hooks";
import { selectUserId } from "@/redux/selectors/auth/auth.selectors";
import toast from "react-hot-toast";

interface ViewPostPageProps {
  params: Promise<{ id: string }>;
}

export default function ViewPostPage({ params }: ViewPostPageProps) {
  const router = useRouter();
  const userId = useAppSelector(selectUserId);
  const unwrappedParams = React.use(params);
  const {
    data: post,
    isLoading,
    error,
  } = useGetPostByIdQuery(unwrappedParams.id);
  const [deletePost, { isLoading: isDeleting }] = useDeletePostMutation();
  const [createComment] = useCreateCommentMutation();
  const [updateComment] = useUpdateCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Track view when post is loaded
  // TODO: Re-enable when backend /views endpoint is implemented
  // useTrackView({
  //   viewableType: "post",
  //   viewableId: unwrappedParams.id,
  //   enabled: !isLoading && !!post,
  // });

  const handleEdit = () => {
    router.push(`/posts/${unwrappedParams.id}/edit`);
  };

  const handleDeleteClick = () => {
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deletePost(unwrappedParams.id).unwrap();
      toast.success("Post deleted successfully");
      router.push("/posts");
    } catch (error) {
      console.error("Failed to delete post:", error);
      toast.error("Failed to delete post");
    }
  };

  const handleCreateComment = async (content: string) => {
    console.log("[Comment] Attempting to create comment:", {
      userId,
      postId: unwrappedParams.id,
      content,
    });

    if (!userId) {
      console.error("[Comment] No userId found");
      toast.error("You must be logged in to comment");
      throw new Error("Not authenticated");
    }

    try {
      const result = await createComment({
        post_id: unwrappedParams.id,
        user_id: userId,
        content,
      }).unwrap();
      console.log("[Comment] Comment created successfully:", result);
    } catch (err) {
      console.error("[Comment] Failed to create comment:", err);
      const error = err as { data?: { message?: string }; message?: string };
      const errorMessage =
        error?.data?.message || error?.message || "Failed to post comment";
      toast.error(errorMessage);
      throw err;
    }
  };

  const handleUpdateComment = async (commentId: string, content: string) => {
    await updateComment({
      id: commentId,
      data: { content },
    }).unwrap();
  };

  const handleDeleteComment = async (commentId: string) => {
    await deleteComment(commentId).unwrap();
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-800 dark:text-red-300">
            Post Not Found
          </h2>
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">
            The post you are looking for could not be found.
          </p>
          <Link
            href="/posts"
            className="mt-4 inline-block text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700"
          >
            ← Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  const readingTime = calculateReadingTime(post.content);

  console.log("[ViewPostPage] Post data:", {
    postId: post.id,
    post: post,
    unwrappedParamsId: unwrappedParams.id,
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <Link
        href="/posts"
        className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 mb-6"
      >
        <svg
          className="w-4 h-4 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Posts
      </Link>

      <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        {/* Featured Image */}
        {post.featured_image && (
          <div className="aspect-video w-full overflow-hidden rounded-t-lg relative">
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </div>
        )}

        <div className="p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <PostStatusBadge status={post.status} />
            {post.category && (
              <Badge variant="info">{post.category.name}</Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
            {post.user && (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">
                    {post.user?.name?.charAt(0)?.toUpperCase() || 'A'}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {post.user.name}
                  </div>
                  <div className="text-xs">
                    {formatRelativeDate(post.created_at)}
                  </div>
                </div>
              </div>
            )}
            <span>•</span>
            <span>{readingTime.text}</span>
            <span>•</span>
            <span>{formatDate(post.created_at)}</span>
          </div>

          {/* Stats & Interactions */}
          <div className="mb-6">
            <PostInteractions
              postId={unwrappedParams.id}
              views={post.views_count}
              initialLikes={post.likes_count}
              comments={post.comments_count}
              size="md"
              showCommentButton={false}
            />
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b">
              {post.tags.map((tag) => (
                <Badge key={tag.id} variant="default">
                  #{tag.tag_id}
                </Badge>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Last updated: {formatRelativeDate(post.updated_at)}
            </div>
            <PostActions
              postId={post.id}
              status={post.status}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <div
        id="comments"
        className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8"
      >
        <CommentList
          postId={unwrappedParams.id}
          onCreateComment={handleCreateComment}
          onUpdateComment={handleUpdateComment}
          onDeleteComment={handleDeleteComment}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
        loading={isDeleting}
      />
    </div>
  );
}
