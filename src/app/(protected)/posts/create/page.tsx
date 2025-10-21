'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { PostForm } from '@/components/posts/PostForm';
import type { Post } from '@/redux/types/posts/postTypes';

export default function CreatePostPage() {
  const router = useRouter();

  const handleSuccess = (post: Post) => {
    router.push(`/posts/${post.id}`);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Create New Post</h1>
        <p className="mt-1 text-sm text-gray-500">
          Write and publish your blog post
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <PostForm
          mode="create"
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}
