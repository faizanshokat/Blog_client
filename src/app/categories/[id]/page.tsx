"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGetCategoryByIdQuery, useGetPostsByCategoryQuery } from "@/redux/api/categories/categoriesApi";
import { formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";
import PublicLayout from "@/components/layout/PublicLayout";
import { Loader2, ArrowLeft } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: category, isLoading } = useGetCategoryByIdQuery(id);
  const { data: posts = [], isLoading: postsLoading } = useGetPostsByCategoryQuery(id);

  if (isLoading || postsLoading) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
        </div>
      </PublicLayout>
    );
  }

  if (!category) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">Category not found</h1>
            <Link href="/" className="text-purple-600 hover:underline">Back to home</Link>
          </div>
        </div>
      </PublicLayout>
    );
  }



  return (
    <PublicLayout>
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <Link href="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 text-white text-5xl font-bold shadow-lg">
              {category.name?.charAt(0) || "C"}
            </div>
            <h1 className="text-5xl font-bold text-gray-900">{category.name}</h1>
            {category.description && <p className="text-xl text-gray-600 max-w-2xl mx-auto">{category.description}</p>}
            <p className="text-gray-500">{posts.length} {posts.length === 1 ? "post" : "posts"}</p>
          </div>

          {posts.length === 0 ? (
            <p className="text-center text-gray-500 py-20">No posts in this category yet.</p>
          ) : (
            <div className="space-y-12">
              {posts.map((post: any) => {
                const readingTime = calculateReadingTime(post.content);
                return (
                  <Link key={post.id} href={`/posts/${post.id}`} className="block group">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden">
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className="relative h-96">
                          {post.featured_image && !post.featured_image.includes("example.com") ? (
                            <Image
                              src={post.featured_image.startsWith("http") ? post.featured_image : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003"}${post.featured_image.startsWith("/") ? post.featured_image : `/uploads/post-images/${post.featured_image}`}`}
                              alt={post.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500"></div>
                          )}
                        </div>
                        <div className="p-10 flex flex-col justify-center space-y-6">
                          <h2 className="text-3xl font-bold text-gray-900 group-hover:text-purple-600 transition">
                            {post.title}
                          </h2>
                          <p className="text-gray-600 line-clamp-3" dangerouslySetInnerHTML={{ __html: post.content.substring(0, 180) + "..." }} />
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            {post.user && (
                              <>
                                <div className="flex items-center gap-2">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold">
                                    {post.user.name?.charAt(0).toUpperCase()}
                                  </div>
                                  <span className="font-medium text-gray-700">{post.user.name}</span>
                                </div>
                                <span>•</span>
                              </>
                            )}
                            <span>{formatRelativeDate(post.created_at)}</span>
                            <span>•</span>
                            <span>{readingTime.text}</span>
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
    </PublicLayout>
  );
}
