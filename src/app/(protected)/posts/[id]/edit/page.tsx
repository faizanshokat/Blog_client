'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useGetPostByIdQuery } from '@/redux/api/posts/postsApi';
import { PostForm } from '@/components/posts/PostForm';
import type { Post } from '@/redux/types/posts/postTypes';

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default function EditPostPage({ params }: EditPostPageProps) {
  const router = useRouter();
  const unwrappedParams = React.use(params);
  const { data: post, isLoading, error } = useGetPostByIdQuery(unwrappedParams.id);

  const handleSuccess = (updatedPost: Post) => {
    router.push(`/posts/${updatedPost.id}`);
  };

  const handleCancel = () => {
    router.back();
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-800">Post Not Found</h2>
          <p className="text-sm text-red-600 mt-1">
            The post you are trying to edit could not be found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Edit Post</h1>
        <p className="mt-1 text-sm text-gray-500">
          Update your blog post
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <PostForm
          mode="edit"
          initialData={post}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}
