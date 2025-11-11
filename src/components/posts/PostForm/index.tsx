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
          router.push('/dashboard');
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
          router.push('/dashboard');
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
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* General Error */}
      {generalError && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3">
          <svg className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-sm text-red-800 dark:text-red-300">{generalError}</p>
        </div>
      )}
      
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <label className="text-sm font-semibold text-gray-900 dark:text-white">Post Title</label>
        </div>
        <TextField
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter an engaging title for your post..."
          error={errors.title}
          required
        />
      </div>
      
      {/* Slug */}
      <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          <label className="text-sm font-semibold text-gray-900 dark:text-white">URL Slug</label>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="autoSlug"
            checked={useAutoSlug}
            onChange={(e) => setUseAutoSlug(e.target.checked)}
            className="rounded text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="autoSlug" className="text-sm text-gray-700 dark:text-gray-300">
            Auto-generate slug from title
          </label>
        </div>
        
        {!useAutoSlug && (
          <div>
            <TextField
              value={manualSlug}
              onChange={(e) => setManualSlug(e.target.value)}
              placeholder="post-url-slug"
              error={errors.slug}
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              URL-friendly version of the title
            </p>
          </div>
        )}
        
        {useAutoSlug && slug && (
          <p className="text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            Slug: <span className="font-mono text-blue-600 dark:text-blue-400 font-semibold">{slug}</span>
          </p>
        )}
      </div>
      
      {/* Content Editor */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <label className="text-sm font-semibold text-gray-900 dark:text-white">
            Content <span className="text-red-500">*</span>
          </label>
        </div>
        <PostEditor
          content={content}
          onChange={setContent}
          placeholder="Write your post content here..."
        />
        {errors.content && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.content}
          </p>
        )}
        
        {/* Reading Stats */}
        <div className="mt-3 flex items-center gap-4 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-lg">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="font-medium">{wordCount} words</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">{readingTime.text}</span>
          </div>
        </div>
      </div>
      
      {/* Category */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <label className="text-sm font-semibold text-gray-900 dark:text-white">Category</label>
        </div>
        <CategorySelect
          value={categoryId}
          onChange={setCategoryId}
          error={errors.categoryId}
        />
      </div>
      
      {/* Tags */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
          </svg>
          <label className="text-sm font-semibold text-gray-900 dark:text-white">Tags</label>
        </div>
        <TagsInput
          value={tagIds}
          onChange={setTagIds}
        />
      </div>
      
      {/* Featured Image */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <label className="text-sm font-semibold text-gray-900 dark:text-white">Featured Image</label>
        </div>
        <ImageUpload
          value={featuredImage}
          onChange={setFeaturedImage}
          onFileChange={setFeaturedImageFile}
          useDirectUpload={true}
        />
      </div>
      
      {/* Status & Publish Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900/50 dark:to-blue-900/20 rounded-xl border border-gray-200 dark:border-gray-700">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <label className="text-sm font-semibold text-gray-900 dark:text-white">Status</label>
          </div>
          <Select
            value={status}
            onChange={(value) => setStatus(value as PostStatus)}
            options={[
              { value: PostStatus.DRAFT, label: 'Draft' },
              { value: PostStatus.PUBLISHED, label: 'Published' },
              { value: PostStatus.ARCHIVED, label: 'Archived' },
            ]}
          />
        </div>
        
        {status === PostStatus.PUBLISHED && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <label className="text-sm font-semibold text-gray-900 dark:text-white">
                Publish Date (Optional)
              </label>
            </div>
            <input
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Leave empty to publish immediately
            </p>
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-6 border-t-2 border-gray-200 dark:border-gray-700">
        <div className="flex gap-3">
          {onCancel && (
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={isLoading}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancel
            </Button>
          )}
        </div>
        
        <div className="flex gap-3">
          {mode === 'create' && (
            <>
              <Button
                type="button"
                variant="secondary"
                onClick={(e) => handleSubmit(e, PostStatus.DRAFT)}
                loading={isLoading}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
                Save as Draft
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={(e) => handleSubmit(e, PostStatus.PUBLISHED)}
                loading={isLoading}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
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
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {status === PostStatus.PUBLISHED ? 'Update & Publish' : 'Save Changes'}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
