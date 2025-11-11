"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGetCategoryByIdQuery, useGetPostsByCategoryQuery } from "@/redux/api/categories/categoriesApi";
import { formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Loader2, ArrowLeft, Eye, Heart, MessageSquare, Clock } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: category, isLoading } = useGetCategoryByIdQuery(id);
  const { data: posts = [], isLoading: postsLoading } = useGetPostsByCategoryQuery(id);

  if (isLoading || postsLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <div className="text-center">
            <Loader2 className="w-16 h-16 animate-spin text-purple-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Loading category...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!category) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Category not found</h1>
            <Link href="/categories" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold">
              <ArrowLeft className="w-4 h-4" />
              Back to categories
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }



  return (
    <>
      <Header />
      <div className="min-h-screen py-16 bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Link href="/categories" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 font-semibold transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to categories
          </Link>

          <div className="text-center space-y-6 py-8">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-600 text-white text-6xl font-bold shadow-2xl">
              {category.name?.charAt(0) || "C"}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">{category.name}</h1>
            {category.description && <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">{category.description}</p>}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 rounded-full shadow-lg border-2 border-gray-200 dark:border-gray-700">
              <span className="text-lg font-bold text-gray-900 dark:text-white">{posts.length}</span>
              <span className="text-gray-600 dark:text-gray-400">{posts.length === 1 ? "post" : "posts"}</span>
            </div>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border-2 border-gray-200 dark:border-gray-700">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-700 mb-6">
                <FolderOpen className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No posts yet</h3>
              <p className="text-gray-600 dark:text-gray-400">Posts in this category will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {posts.map((post: any) => {
                const readingTime = calculateReadingTime(post.content);
                return (
                  <Link key={post.id} href={`/posts/${post.id}`} className="group">
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 h-full flex flex-col">
                      <div className="relative h-64 overflow-hidden">
                        {post.featured_image && !post.featured_image.includes("example.com") ? (
                          <Image
                            src={post.featured_image.startsWith("http") ? post.featured_image : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003"}${post.featured_image.startsWith("/") ? post.featured_image : `/uploads/post-images/${post.featured_image}`}`}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500"></div>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors mb-3 line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4 flex-1" dangerouslySetInnerHTML={{ __html: post.content.substring(0, 150) + "..." }} />
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex items-center gap-3">
                            {post.user && (
                              <div className="flex items-center gap-2">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                                  {post.user.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{post.user.name}</span>
                                  <span className="text-xs text-gray-500 dark:text-gray-400">{formatRelativeDate(post.created_at)}</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              <span>{post.views_count || 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              <span>{post.likes_count || 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{readingTime.text}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
