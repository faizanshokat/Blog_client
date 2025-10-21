'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/redux/hooks';
import { selectUserId } from '@/redux/selectors/auth/auth.selectors';
import { useCreatePostMutation, useUpdatePostMutation } from '@/redux/api/posts/postsApi';
import { PostEditor } from '../PostEditor';
import { ImageUpload } from '../ImageUpload';
import { CategorySelect } from '../CategorySelect';
import { TagsInput } from '../TagsInput';
import TextField from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { PostStatus, type Post, type CreatePostDto, type UpdatePostDto } from '@/redux/types/posts/postTypes';
import { useSlugify } from '@/hooks/useSlugify';
import { calculateReadingTime, countWords } from '@/utils/readingTime';
import { formatDateTimeLocal } from '@/utils/formatDate';
import toast from 'react-hot-toast';

interface PostFormProps {
  mode: 'create' | 'edit';
  initialData?: Post;
  onSuccess?: (post: Post) => void;
  onCancel?: () => void;
}

export function PostForm({ mode, initialData, onSuccess, onCancel }: PostFormProps) {
  const router = useRouter();
  const userId = useAppSelector(selectUserId);
  
  const [createPost, { isLoading: isCreating }] = useCreatePostMutation();
  const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation();
  
  // Form state
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [categoryId, setCategoryId] = useState(initialData?.category_id || '');
  const [tagIds, setTagIds] = useState<string[]>([]);
  const [featuredImage, setFeaturedImage] = useState(initialData?.featured_image || '');
  const [featuredImageFile, setFeaturedImageFile] = useState<File | null>(null);
  const [status, setStatus] = useState<PostStatus>(initialData?.status || PostStatus.DRAFT);
  const [publishedAt, setPublishedAt] = useState(
    initialData?.published_at ? formatDateTimeLocal(initialData.published_at) : ''
  );
  const [manualSlug, setManualSlug] = useState(initialData?.slug || '');
  const [useAutoSlug, setUseAutoSlug] = useState(!initialData?.slug);
  
  // Auto-generate slug from title
  const autoSlug = useSlugify(title);
  const slug = useAutoSlug ? autoSlug : manualSlug;
  
  // Form validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string>();
  
  // Calculate reading stats
  const readingTime = calculateReadingTime(content);
  const wordCount = countWords(content);
  
  const isLoading = isCreating || isUpdating;
  
  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (title.length > 200) {
      newErrors.title = 'Title must be less than 200 characters';
    }
    
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    } else if (content.length < 50) {
      newErrors.content = 'Content must be at least 50 characters';
    }
    
    if (!categoryId) {
      newErrors.categoryId = 'Category is required';
    }
    
    if (!slug) {
      newErrors.slug = 'Slug is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent, submitStatus?: PostStatus) => {
    e.preventDefault();
    
    if (!userId) {
      setGeneralError('User not authenticated');
      return;
    }
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }
    
    setGeneralError(undefined);
    
    const finalStatus = submitStatus || status;
    
    interface ApiError {
      status?: number;
      data?: { message?: string; error?: string };
      message?: string;
    }

    try {
      if (mode === 'create') {
        // If there's a file to upload, use FormData
        if (featuredImageFile) {
          const formData = new FormData();
          formData.append('title', title);
          formData.append('slug', slug);
          formData.append('content', content);
          formData.append('user_id', userId);
          formData.append('category_id', categoryId);
          formData.append('status', finalStatus);
          formData.append('featured_image', featuredImageFile);
          
          if (finalStatus === PostStatus.PUBLISHED && publishedAt) {
            formData.append('published_at', publishedAt);
          }
          
          const result = await createPost(formData).unwrap();
          toast.success('Post created successfully!');
          onSuccess?.(result);
          router.push('/posts');
        } else {
          // No file, send JSON
          const postData: CreatePostDto = {
            title,
            slug,
            content,
            user_id: userId,
            category_id: categoryId,
            status: finalStatus,
            featured_image: featuredImage || undefined,
            published_at: finalStatus === PostStatus.PUBLISHED && publishedAt 
              ? publishedAt 
              : undefined,
          };
          
          const result = await createPost(postData).unwrap();
          toast.success('Post created successfully!');
          onSuccess?.(result);
          router.push('/posts');
        }
      } else if (initialData) {
        // If there's a file to upload, use FormData
        if (featuredImageFile) {
          const formData = new FormData();
          formData.append('title', title);
          formData.append('slug', slug);
          formData.append('content', content);
          formData.append('category_id', categoryId);
          formData.append('status', finalStatus);
          formData.append('featured_image', featuredImageFile);
          
          if (finalStatus === PostStatus.PUBLISHED && publishedAt) {
            formData.append('published_at', publishedAt);
          }
          
          const result = await updatePost({ 
            id: initialData.id, 
            data: formData 
          }).unwrap();
          toast.success('Post updated successfully!');
          onSuccess?.(result);
          router.push(`/posts/${result.id}`);
        } else {
          // No file, send JSON
          const postData: UpdatePostDto = {
            title,
            slug,
            content,
            category_id: categoryId,
            status: finalStatus,
            featured_image: featuredImage || undefined,
            published_at: finalStatus === PostStatus.PUBLISHED && publishedAt 
              ? publishedAt 
              : undefined,
          };
          
          const result = await updatePost({ 
            id: initialData.id, 
            data: postData 
          }).unwrap();
          toast.success('Post updated successfully!');
          onSuccess?.(result);
          router.push(`/posts/${result.id}`);
        }
      }
    } catch (error) {
      const apiError = error as ApiError;
      let message = 'Failed to save post';
      
      // Handle specific error codes
      if (apiError.status === 409) {
        // 409 Conflict - Usually slug already exists
        message = 'A post with this URL slug already exists. Please change the title or uncheck "Auto-generate slug" to create a custom one.';
        setErrors({ ...errors, slug: 'This slug is already taken' });
      } else if (apiError.status === 400) {
        // 400 Bad Request - Validation error
        message = apiError.data?.message || apiError.data?.error || 'Invalid data. Please check your input.';
      } else if (apiError.status === 401 || apiError.status === 403) {
        // Authentication/Authorization error
        message = 'You do not have permission to perform this action.';
      } else if (apiError.status === 500) {
        // Server error
        message = 'Server error occurred. Please try again later.';
      } else {
        // Generic error
        message = apiError.data?.message || apiError.message || 'Failed to save post';
      }
      
      setGeneralError(message);
      toast.error(message);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* General Error */}
      {generalError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{generalError}</p>
        </div>
      )}
      
      {/* Title */}
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter post title..."
        error={errors.title}
        required
      />
      
      {/* Slug */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="autoSlug"
            checked={useAutoSlug}
            onChange={(e) => setUseAutoSlug(e.target.checked)}
            className="rounded"
          />
          <label htmlFor="autoSlug" className="text-sm text-gray-700">
            Auto-generate slug from title
          </label>
        </div>
        
        {!useAutoSlug && (
          <div>
            <TextField
              label="Slug"
              value={manualSlug}
              onChange={(e) => setManualSlug(e.target.value)}
              placeholder="post-url-slug"
              error={errors.slug}
            />
            <p className="mt-1 text-xs text-gray-500">URL-friendly version of the title</p>
          </div>
        )}
        
        {useAutoSlug && slug && (
          <p className="text-sm text-gray-500">
            Slug: <span className="font-mono text-blue-600">{slug}</span>
          </p>
        )}
      </div>
      
      {/* Content Editor */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Content <span className="text-red-500">*</span>
        </label>
        <PostEditor
          content={content}
          onChange={setContent}
          placeholder="Write your post content here..."
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-600">{errors.content}</p>
        )}
        
        {/* Reading Stats */}
        <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{readingTime.text}</span>
        </div>
      </div>
      
      {/* Category */}
      <CategorySelect
        value={categoryId}
        onChange={setCategoryId}
        error={errors.categoryId}
      />
      
      {/* Tags */}
      <TagsInput
        value={tagIds}
        onChange={setTagIds}
      />
      
      {/* Featured Image */}
      <ImageUpload
        value={featuredImage}
        onChange={setFeaturedImage}
        onFileChange={setFeaturedImageFile}
        useDirectUpload={true}
      />
      
      {/* Status & Publish Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label="Status"
          value={status}
          onChange={(value) => setStatus(value as PostStatus)}
          options={[
            { value: PostStatus.DRAFT, label: 'Draft' },
            { value: PostStatus.PUBLISHED, label: 'Published' },
            { value: PostStatus.ARCHIVED, label: 'Archived' },
          ]}
        />
        
        {status === PostStatus.PUBLISHED && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Publish Date (Optional)
            </label>
            <input
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="mt-1 text-xs text-gray-500">
              Leave empty to publish immediately
            </p>
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t">
        <div className="flex gap-2">
          {onCancel && (
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
          )}
        </div>
        
        <div className="flex gap-2">
          {mode === 'create' && (
            <>
              <Button
                type="button"
                variant="secondary"
                onClick={(e) => handleSubmit(e, PostStatus.DRAFT)}
                loading={isLoading}
              >
                Save as Draft
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={(e) => handleSubmit(e, PostStatus.PUBLISHED)}
                loading={isLoading}
              >
                Publish
              </Button>
            </>
          )}
          
          {mode === 'edit' && (
            <Button
              type="submit"
              variant="primary"
              loading={isLoading}
            >
              {status === PostStatus.PUBLISHED ? 'Update & Publish' : 'Save Changes'}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
