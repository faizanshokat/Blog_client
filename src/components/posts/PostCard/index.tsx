import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { PostStatus as PostStatusBadge } from "../PostStatus";
import { PostInteractions } from "../PostInteractions";
import type { Post } from "@/redux/types/posts/postTypes";
import { formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";

interface PostCardProps {
  post: Post;
  showActions?: boolean;
  onEdit?: (postId: string) => void;
  onDelete?: (postId: string) => void;
}

export function PostCard({
  post,
  showActions = false,
  onEdit,
  onDelete,
}: PostCardProps) {
  const readingTime = calculateReadingTime(post.content);
  const [imgSrc, setImgSrc] = React.useState<string>('');
  const [hasError, setHasError] = React.useState(false);

  // Fix image URL - prepend API URL if needed
  const getImageUrl = (imageUrl: string | undefined, useFallback: boolean = false) => {
    if (!imageUrl || imageUrl === '') {
      return '';
    }
    
    // Skip fake/dummy URLs (from seed data)
    if (imageUrl.includes('example.com')) {
      return '';
    }
    
    // If already a full URL (http/https), return as is
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
      return imageUrl;
    }
    
    // If starts with /, it's a relative path from API
    if (imageUrl.startsWith('/')) {
      const fullUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003'}${imageUrl}`;
      return fullUrl;
    }
    
    // If just a filename, try post-images first, then fallback to media
    const folder = useFallback ? 'media' : 'post-images';
    const url = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003'}/uploads/${folder}/${imageUrl}`;
    return url;
  };

  // Set initial image URL
  React.useEffect(() => {
    const url = getImageUrl(post.featured_image);
    setImgSrc(url);
    setHasError(false);
  }, [post.featured_image]);

  // Handle image load error with fallback
  const handleImageError = () => {
    if (!hasError && post.featured_image && !post.featured_image.startsWith('http')) {
      // Try fallback to media folder for filename-only values
      setHasError(true);
      const fallbackUrl = getImageUrl(post.featured_image, true);
      setImgSrc(fallbackUrl);
    } else {
      // If fallback also fails, clear the image
      setImgSrc('');
    }
  };

  return (
    <Card hover className="h-full flex flex-col">
      {/* Featured Image */}
      {imgSrc && (
        <div className="aspect-video w-full overflow-hidden rounded-t-lg relative">
          <Image
            src={imgSrc}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleImageError}
          />
        </div>
      )}

      <div className="flex-1 flex flex-col p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <PostStatusBadge status={post.status} size="sm" />
          {post.category && (
            <span className="text-xs text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
              {post.category.name}
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/posts/${post.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 line-clamp-2 mb-2">
            {post.title}
          </h3>
        </Link>

        {/* Content Preview */}
        <div
          className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4 flex-1"
          dangerouslySetInnerHTML={{
            __html: post.content.substring(0, 150) + "...",
          }}
        />

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            {post.user && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-white">
                    {post.user?.name?.charAt(0)?.toUpperCase() || 'A'}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-gray-900 dark:text-gray-100">
                    {post.user.name}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatRelativeDate(post.created_at)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 dark:text-gray-400">{readingTime.text}</span>
            <PostInteractions
              postId={post.id}
              views={post.views_count}
              initialLikes={post.likes_count}
              comments={post.comments_count}
              size="sm"
              showCommentButton={true}
            />
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            {onEdit && (
              <button
                onClick={() => onEdit(post.id)}
                className="flex-1 px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(post.id)}
                className="flex-1 px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
