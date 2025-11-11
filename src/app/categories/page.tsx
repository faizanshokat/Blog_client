"use client";

import Link from "next/link";
import { useGetAllCategoriesQuery } from "@/redux/api/categories/categoriesApi";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Loader2, FolderOpen, TrendingUp, Sparkles } from "lucide-react";

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useGetAllCategoriesQuery();

  return (
    <>
      <Header />
      <div className="min-h-screen py-16 bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-600 text-white mb-6 shadow-2xl">
              <Sparkles className="w-10 h-10" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">Explore Categories</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover amazing content across different topics</p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                <FolderOpen className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No categories yet</h3>
              <p className="text-gray-600 dark:text-gray-400">Categories will appear here once created.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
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
                  <Link
                    key={category.id}
                    href={`/categories/${category.id}`}
                    className="group relative overflow-hidden"
                  >
                    <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 text-center transform hover:-translate-y-2 h-full">
                      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                      <div className="relative">
                        <div className={`h-28 w-28 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${gradient} flex items-center justify-center text-5xl font-bold text-white shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                          {category.name?.charAt(0) || "C"}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 transition-all">
                          {category.name}
                        </h3>
                        {category.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                            {category.description}
                          </p>
                        )}
                        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                          <TrendingUp className="w-4 h-4" />
                          <span>{postCount} {postCount === 1 ? "post" : "posts"}</span>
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
