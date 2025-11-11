"use client";

import Link from "next/link";
import Image from "next/image";
import PublicLayout from "@/components/layout/PublicLayout";
import { useGetAllPostsQuery } from "@/redux/api/posts/postsApi";
import { useGetAllCategoriesQuery } from "@/redux/api/categories/categoriesApi";
import { calculateReadingTime } from "@/utils/readingTime";
import { PostStatus } from "@/redux/types/posts/postTypes";
import { Loader2 } from "lucide-react";

export default function HomePage() {
  const { data: allPosts = [], isLoading: postsLoading } = useGetAllPostsQuery();
  const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategoriesQuery();

  const publishedPosts = allPosts.filter((post) => post.status === PostStatus.PUBLISHED);

  let categoryPosts = categories.slice(0, 12).map((category) => {
    const post = publishedPosts.find((p) => p.category?.id === category.id);
    return post ? { ...post, categoryName: category.name } : null;
  }).filter(Boolean);

  if (categoryPosts.length === 0) {
    categoryPosts = publishedPosts.slice(0, 12).map((post) => ({
      ...post,
      categoryName: post.category?.name || "",
    }));
  }

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative bg-white dark:bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Create Your Blog Without Limits
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10">
              Share your stories with the world. Build your audience and grow your brand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register" className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-full hover:bg-blue-700 transition shadow-lg">
                Get Started
              </Link>
              <Link href="#posts" className="px-8 py-4 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white text-lg font-semibold rounded-full hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition">
                Explore Posts
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Posts Section */}
      <section id="posts" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Latest Stories</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Discover amazing content from our community</p>
          </div>
          
          {postsLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
            </div>
          ) : categoryPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No posts available yet. Create your first post!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryPosts.map((post: Post, index) => {
                const readingTime = calculateReadingTime(post.content);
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
                  <Link key={post.id} href={`/posts/${post.id}`} className="group">
                    <article className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                      {post.featured_image && !post.featured_image.includes("example.com") ? (
                        <div className="relative h-56 overflow-hidden">
                          <Image
                            src={post.featured_image.startsWith("http") ? post.featured_image : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003"}${post.featured_image.startsWith("/") ? post.featured_image : `/uploads/post-images/${post.featured_image}`}`}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div className={`h-56 bg-gradient-to-br ${gradient}`}></div>
                      )}
                      <div className="p-6">
                        {(post.category?.name || post.categoryName) && (
                          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                            {post.category?.name || post.categoryName}
                          </span>
                        )}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-2 mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4" dangerouslySetInnerHTML={{ __html: post.content.substring(0, 120) + "..." }} />
                        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
                          <span className="font-medium">{post.user?.name || "Anonymous"}</span>
                          <span>•</span>
                          <span>{readingTime.text}</span>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Explore Categories</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Find content that interests you</p>
          </div>
          
          {categoriesLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No categories available yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category, index) => {
                const gradients = [
                  "from-blue-500 to-cyan-500",
                  "from-purple-500 to-pink-500",
                  "from-green-500 to-emerald-500",
                  "from-red-500 to-orange-500",
                  "from-indigo-500 to-blue-500",
                  "from-yellow-500 to-orange-500",
                  "from-pink-500 to-rose-500",
                  "from-teal-500 to-cyan-500",
                ];
                const gradient = gradients[index % gradients.length];
                const postCount = category.posts?.length || 0;

                return (
                  <Link key={category.id} href={`/categories/${category.id}`} className="group">
                    <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-700 transition-all text-center border-2 border-transparent hover:border-blue-600 dark:hover:border-blue-400">
                      <div className={`h-16 w-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl font-bold text-white group-hover:scale-110 transition-transform`}>
                        {category.name?.charAt(0) || "C"}
                      </div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-500">{postCount} posts</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
