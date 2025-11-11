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
  const createExcerpt = (content?: string | null) => {
    if (!content) return "";
    const plain = content.replace(/<[^>]+>/g, "").trim();
    return plain.length > 220 ? `${plain.slice(0, 220)}…` : plain;
  };

  return (
    <PublicLayout>
      <div className="bg-gradient-to-br from-slate-100 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 py-20">
          <div className="text-center mb-14 sm:mb-16">
            <span className="inline-flex items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-300">
              Discover the latest stories
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Posts
            </h1>
            <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
              Curated insights, tutorials, and essays from our community of writers.
            </p>
          </div>

          {/* Loading / empty */}
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
            </div>
          ) : publishedPosts.length === 0 ? (
            <div className="text-center py-20">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                <BookOpen className="h-9 w-9 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                No posts yet
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Be the first to share your story!
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {publishedPosts.map((post, idx) => {
                const reading = calculateReadingTime(post.content);

                // Author display — no “Anonymous”
                const displayName =
                  post.user?.name?.trim() ||
                  post.user?.email?.trim() ||
                  "";
                const hasImage =
                  post.featured_image && !post.featured_image.includes("example.com");
                const imageSrc = hasImage
                  ? post.featured_image && post.featured_image.startsWith("http")
                    ? post.featured_image
                    : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003"}${
                        post.featured_image && post.featured_image.startsWith("/")
                          ? post.featured_image
                          : `/uploads/post-images/${post.featured_image ?? ""}`
                      }`
                  : "";

                return (
                  <Link key={post.id} href={`/posts/${post.id}`} className="block group">
                    <article className="relative overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/90 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-[0_32px_80px_-36px_rgba(37,99,235,0.45)] dark:border-slate-800/70 dark:bg-slate-900/80 dark:hover:border-blue-400/60">
                      <div className="p-7 sm:p-9">
                        {/* Category + reading time */}
                        <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {post.category && (
                            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-600 dark:text-blue-300">
                              {post.category.name}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 uppercase tracking-wide">
                            <BookOpen className="h-4 w-4" />
                            {reading.text}
                          </span>
                          <span className="inline-flex items-center gap-1 uppercase tracking-wide">
                            <Eye className="h-4 w-4" />
                            {post.views_count ?? 0} views
                          </span>
                        </div>

                        <h2 className="mb-4 text-3xl font-bold leading-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                          {post.title}
                        </h2>

                        {hasImage && (
                          <div className="relative mb-6 overflow-hidden rounded-2xl bg-slate-200/60 dark:bg-slate-800/60" style={{ height: "18rem" }}>
                            <Image
                              src={imageSrc}
                              alt={post.title}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              priority={idx === 0}
                            />
                          </div>
                        )}

                        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                          {createExcerpt(post.content)}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-700">
                          <div className="flex items-center gap-3">
                            {displayName ? (
                              <>
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold">
                                  {(displayName[0] || "U").toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-medium text-slate-900 dark:text-white">
                                    {displayName}
                                  </p>
                                  <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {formatRelativeDate(post.created_at)}
                                  </p>
                                </div>
                              </>
                            ) : (
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Published {formatRelativeDate(post.created_at)}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-2">
                              <Heart className="h-4 w-4" />
                              {post.likes_count ?? 0}
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <MessageSquare className="h-4 w-4" />
                              {post.comments_count ?? 0}
                            </span>
                          </div>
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
