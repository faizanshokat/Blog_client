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

// ...imports unchanged

export function PostCard({
  post,
  showActions = false,
  onEdit,
  onDelete,
}: PostCardProps) {
  const readingTime = calculateReadingTime(post.content);

  const [imgSrc, setImgSrc] = React.useState<string>("");
  const [hasError, setHasError] = React.useState(false);

  const getImageUrl = (imageUrl?: string, useFallback = false) => {
    if (!imageUrl || imageUrl === "") return "";
    if (imageUrl.includes("example.com")) return "";
    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://"))
      return imageUrl;
    if (imageUrl.startsWith("/"))
      return `${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`;
    const folder = useFallback ? "media" : "post-images";
    return `${process.env.NEXT_PUBLIC_API_URL}/uploads/${folder}/${imageUrl}`;
  };

  React.useEffect(() => {
    setImgSrc(getImageUrl(post.featured_image));
    setHasError(false);
  }, [post.featured_image]);

  const handleImageError = () => {
    if (
      !hasError &&
      post.featured_image &&
      !post.featured_image.startsWith("http")
    ) {
      setHasError(true);
      setImgSrc(getImageUrl(post.featured_image, true));
    } else {
      setImgSrc("");
    }
  };

  // author display (no Anonymous)
  const displayName = post.user?.username?.trim() || post.user?.email?.trim() || "";

  return (
    <Card hover className="h-full flex flex-col">
      <div className="flex-1 flex flex-col p-5">
        <Link href={`/posts/${post.id}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-900 mb-3">
            {post.title}
          </h2>
        </Link>

        <div className="flex items-center justify-between gap-2 mb-4">
          <PostStatusBadge status={post.status} size="sm" />
          {post.category && (
            <span className="text-xs text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2.5 py-1 rounded">
              {post.category.name}
            </span>
          )}
        </div>

        {imgSrc && (
          <div className="relative w-full h-60 rounded-xl overflow-hidden mb-5">
            <Image
              src={imgSrc}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
              onError={handleImageError}
            />
          </div>
        )}

        <div
          className="text-sm leading-relaxed text-gray-800 dark:text-gray-600 mb-4 line-clamp-3"
          dangerouslySetInnerHTML={{
            __html: post.content.substring(0, 200) + "...",
          }}
        />

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            {displayName && (
              <>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xs font-semibold">
                  {(displayName[0] || "U").toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {displayName}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatRelativeDate(post.created_at)}
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {readingTime.text}
            </span>
            <PostInteractions
              postId={post.id}
              views={post.views_count}
              initialLikes={post.likes_count}
              comments={post.comments_count}
              size="sm" 
              showCommentButton
            />
          </div>
        </div>

        {showActions && (
          <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            {onEdit && (
              <button
                onClick={() => onEdit(post.id)}
                className="flex-1 px-3 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(post.id)}
                className="flex-1 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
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
