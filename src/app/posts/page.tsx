"use client";

import Link from "next/link";
import Image from "next/image";
import { useGetAllPostsQuery } from "@/redux/api/posts/postsApi";
import { formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";
import PublicLayout from "@/components/layout/PublicLayout";
import { PostStatus } from "@/redux/types/posts/postTypes";
import { Loader2, BookOpen, Eye, Heart, MessageSquare } from "lucide-react";

export default function PostsPage() {
  const { data: allPosts = [], isLoading } = useGetAllPostsQuery();
  const publishedPosts = allPosts.filter((p) => p.status === PostStatus.PUBLISHED);

  return (
    <PublicLayout>
      {/* Page background + vertical rhythm */}
      <div className="py-16 sm:py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
        {/* Center column */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-14">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
              All Posts
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Read inspiring stories from our writers
            </p>
          </div>

          {/* Loading / empty */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            </div>
          ) : publishedPosts.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                <BookOpen className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                No posts yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400">Be the first to share your story!</p>
            </div>
          ) : (
            /* Stacked, centered posts with spacing */
            <div className="space-y-8">
              {publishedPosts.map((post) => {
                const reading = calculateReadingTime(post.content);

                // Author display — no “Anonymous”
                const displayName =
                  post.user?.name?.trim() ||
                  post.user?.email?.trim() ||
                  "";

                return (
                  <Link key={post.id} href={`/posts/${post.id}`} className="block group">
                    <article className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 p-6 sm:p-7">
                      {/* Title first */}
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {post.title}
                      </h2>

                      {/* Meta row: category + reading time */}
                      <div className="flex items-center gap-3 mb-4">
                        {post.category && (
                          <span className="px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-full">
                            {post.category.name}
                          </span>
                        )}
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{reading.text}</span>
                      </div>

                      {/* Optional image */}
                      {post.featured_image && !post.featured_image.includes("example.com") && (
                        <div className="relative h-64 w-full rounded-xl overflow-hidden mb-5">
                          <Image
                            src={
                              post.featured_image.startsWith("http")
                                ? post.featured_image
                                : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003"}${
                                    post.featured_image.startsWith("/")
                                      ? post.featured_image
                                      : `/uploads/post-images/${post.featured_image}`
                                  }`
                            }
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}

                      {/* Content under title / image */}
                      <p
                        className="text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-6"
                        dangerouslySetInnerHTML={{ __html: post.content.substring(0, 250) + "..." }}
                      />

                      {/* Footer: author (hidden if none) + stats */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                          {displayName && (
                            <>
                              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                                {(displayName[0] || "U").toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm text-gray-900 dark:text-gray-100 font-medium">{displayName}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {formatRelativeDate(post.created_at)}
                                </p>
                              </div>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-5 text-xs text-gray-600 dark:text-gray-400">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {post.views_count ?? 0}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            {post.likes_count ?? 0}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            {post.comments_count ?? 0}
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
