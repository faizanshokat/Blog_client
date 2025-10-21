"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  TrendingUp,
  Users,
  BookOpen,
  MessageSquare,
  Loader2,
} from "lucide-react";
import PublicLayout from "@/components/layout/PublicLayout";
import { useGetAllPostsQuery } from "@/redux/api/posts/postsApi";
import { useGetAllCategoriesQuery } from "@/redux/api/categories/categoriesApi";
import { formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";
import { PostStatus } from "@/redux/types/posts/postTypes";

export default function HomePage() {
  // Fetch real data from backend
  const {
    data: allPosts = [],
    isLoading: postsLoading,
    error: postsError,
  } = useGetAllPostsQuery();
  const { data: categories = [], isLoading: categoriesLoading } =
    useGetAllCategoriesQuery();

  // Filter published posts only for homepage
  const publishedPosts = allPosts.filter(
    (post) => post.status === PostStatus.PUBLISHED
  );

  // Get featured posts (latest 6 published posts)
  const featuredPosts = publishedPosts.slice(0, 6);

  // Calculate real stats from data
  const stats = {
    totalPosts: publishedPosts.length,
    totalAuthors: new Set(publishedPosts.map((post) => post.user_id)).size,
    totalComments: publishedPosts.reduce(
      (sum, post) => sum + (post.comments_count || 0),
      0
    ),
    totalViews: publishedPosts.reduce(
      (sum, post) => sum + (post.views_count || 0),
      0
    ),
  };

  // Get popular categories (first 6)
  const popularCategories = categories.slice(0, 6);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Share Your Stories,
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Inspire the World
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
              Join a vibrant community of writers and readers. Share insights,
              ask questions, and connect with people who share your passions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/posts"
                className="px-8 py-4 text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-600 dark:hover:border-blue-500 transition-all inline-flex items-center justify-center gap-2"
              >
                Explore Posts
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Real Data from Backend */}
      <section className="py-12 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {postsLoading ? (
                  <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                ) : (
                  `${stats.totalPosts.toLocaleString()}+`
                )}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Published Posts
              </div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {postsLoading ? (
                  <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                ) : (
                  `${stats.totalAuthors.toLocaleString()}+`
                )}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Active Writers
              </div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-pink-100 dark:bg-pink-900/20 rounded-lg">
                  <MessageSquare className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {postsLoading ? (
                  <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                ) : (
                  `${stats.totalComments.toLocaleString()}+`
                )}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Comments
              </div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {postsLoading ? (
                  <Loader2 className="h-8 w-8 animate-spin mx-auto" />
                ) : (
                  `${stats.totalViews.toLocaleString()}+`
                )}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total Views
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section - Real Data from Backend */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Stories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Discover the most engaging content from our community
            </p>
          </div>

          {/* Loading State */}
          {postsLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700 animate-pulse"
                >
                  <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {postsError && (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 mb-4">
                <svg
                  className="w-8 h-8 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Failed to load posts
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Unable to fetch posts from the server. Please try again later.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Retry
              </button>
            </div>
          )}

          {/* Posts Grid - Real Data */}
          {!postsLoading && !postsError && (
            <>
              {featuredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                    <BookOpen className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No posts yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Be the first to share your story!
                  </p>
                  <Link
                    href="/auth/register"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {featuredPosts.map((post) => {
                    const readingTime = calculateReadingTime(post.content);
                    return (
                      <div
                        key={post.id}
                        className="bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-200 dark:border-gray-700"
                      >
                        {post.featured_image &&
                        !post.featured_image.includes("example.com") ? (
                          <div className="h-48 overflow-hidden relative">
                            <Image
                              src={
                                post.featured_image.startsWith("http")
                                  ? post.featured_image
                                  : `${
                                      process.env.NEXT_PUBLIC_API_URL ||
                                      "http://localhost:3003"
                                    }${
                                      post.featured_image.startsWith("/")
                                        ? post.featured_image
                                        : `/uploads/post-images/${post.featured_image}`
                                    }`
                              }
                              alt={post.title}
                              fill
                              className="object-cover hover:scale-105 transition-transform duration-300"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              priority
                            />
                          </div>
                        ) : (
                          <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500"></div>
                        )}

                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            {post.category && (
                              <span className="px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-full">
                                {post.category.name}
                              </span>
                            )}
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {readingTime.text}
                            </span>
                          </div>

                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                            {post.title}
                          </h3>

                          <p
                            className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3"
                            dangerouslySetInnerHTML={{
                              __html: post.content.substring(0, 150) + "...",
                            }}
                          />

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                                {post.user?.name?.charAt(0).toUpperCase() ||
                                  "A"}
                              </div>
                              <div>
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                  {post.user?.name || "Anonymous"}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {formatRelativeDate(post.created_at)}
                                </p>
                              </div>
                            </div>
                            <Link
                              href={`/posts/${post.id}`}
                              className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                            >
                              Read more →
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {featuredPosts.length > 0 && (
                <div className="text-center mt-12">
                  <Link
                    href="/posts"
                    className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-600 dark:hover:border-blue-500 transition-all"
                  >
                    View All Posts
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Categories Section - Real Data from Backend */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Popular Categories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Explore topics that interest you
            </p>
          </div>

          {/* Loading State */}
          {categoriesLoading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 animate-pulse"
                >
                  <div className="h-16 w-16 mx-auto mb-4 rounded-xl bg-gray-200 dark:bg-gray-700"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mx-auto w-20"></div>
                </div>
              ))}
            </div>
          )}

          {/* Categories Grid - Real Data */}
          {!categoriesLoading && (
            <>
              {popularCategories.length === 0 ? (
                <div className="text-center py-12 text-gray-600 dark:text-gray-400">
                  <p>No categories available yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {popularCategories.map((category, index) => {
                    const gradients = [
                      "from-blue-500 to-cyan-500",
                      "from-purple-500 to-pink-500",
                      "from-green-500 to-emerald-500",
                      "from-red-500 to-orange-500",
                      "from-indigo-500 to-blue-500",
                      "from-yellow-500 to-orange-500",
                    ];
                    const gradient = gradients[index % gradients.length];

                    return (
                      <Link
                        key={category.id}
                        href={`/categories/${category.id}`}
                        className="group p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-lg transition-all text-center"
                      >
                        <div
                          className={`h-16 w-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-3xl transform group-hover:scale-110 transition-transform`}
                        >
                          {category.name?.charAt(0) || "C"}
                        </div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                          {category.name}
                        </h3>
                      </Link>
                    );
                  })}
                </div>
              )}

              {popularCategories.length > 0 && categories.length > 6 && (
                <div className="text-center mt-8">
                  <Link
                    href="/categories"
                    className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-600 dark:hover:border-blue-500 transition-all"
                  >
                    View All Categories
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Share Your Voice?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of writers and readers. Start your journey today.
            </p>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
            >
              Create Free Account
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
