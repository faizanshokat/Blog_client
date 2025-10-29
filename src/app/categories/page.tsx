"use client";

import Link from "next/link";
import { useGetAllCategoriesQuery } from "@/redux/api/categories/categoriesApi";
import PublicLayout from "@/components/layout/PublicLayout";
import { Loader2, FolderOpen } from "lucide-react";

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useGetAllCategoriesQuery();

  return (
    <PublicLayout>
      <div className="py-12 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">All Categories</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">Explore topics that interest you</p>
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                    className="group p-8 bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-xl transition-all duration-300 text-center transform hover:-translate-y-2"
                  >
                    <div className={`h-24 w-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-4xl font-bold text-white shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      {category.name?.charAt(0) || "C"}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {postCount} {postCount === 1 ? "post" : "posts"}
                    </p>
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
