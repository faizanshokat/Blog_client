"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  useGetAllPostsQuery,
  useDeletePostMutation,
} from "@/redux/api/posts/postsApi";
import { PostList } from "@/components/posts/PostList";
import { PostFilters } from "@/components/posts/PostFilters";
import { ConfirmDialog } from "@/components/posts/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import { PostStatus } from "@/redux/types/posts/postTypes";
import toast from "react-hot-toast";

export default function PostsPage() {
  const router = useRouter();

  // Filters state
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState<PostStatus | "all">("all");
  const [sortBy, setSortBy] = useState<"recent" | "popular" | "title">(
    "recent"
  );

  // Delete confirmation
  const [deletePostId, setDeletePostId] = useState<string | null>(null);

  // Fetch posts
  const { data: allPosts = [], isLoading } = useGetAllPostsQuery(
    categoryId ? { categoryId } : undefined
  );
  const [deletePost, { isLoading: isDeleting }] = useDeletePostMutation();

  // Filter posts
  const filteredPosts = allPosts
    .filter((post) => {
      if (status !== "all" && post.status !== status) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        case "popular":
          return b.views_count - a.views_count;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  const handleEdit = (postId: string) => {
    router.push(`/posts/${postId}/edit`);
  };

  const handleDeleteClick = (postId: string) => {
    setDeletePostId(postId);
  };

  const handleDeleteConfirm = async () => {
    if (!deletePostId) return;

    try {
      await deletePost(deletePostId).unwrap();
      toast.success("Post deleted successfully");
      setDeletePostId(null);
    } catch {
      toast.error("Failed to delete post");
    }
  };

  const handleClearFilters = () => {
    setCategoryId("");
    setStatus("all");
    setSortBy("recent");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Manage Posts
          </h1>
          <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
            Manage and view all your blog posts
          </p>
        </div>
        <Link href="/posts/create">
          <Button variant="primary">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Post
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <PostFilters
          categoryId={categoryId}
          status={status}
          sortBy={sortBy}
          onCategoryChange={setCategoryId}
          onStatusChange={setStatus}
          onSortChange={setSortBy}
          onClear={handleClearFilters}
        />
      </div>

      {/* Results count */}
      {!isLoading && (
        <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredPosts.length}{" "}
          {filteredPosts.length === 1 ? "post" : "posts"}
        </div>
      )}

      {/* Posts List */}
      <PostList
        posts={filteredPosts}
        loading={isLoading}
        showActions
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deletePostId}
        onClose={() => setDeletePostId(null)}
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
