'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGetAllCategoriesQuery } from '@/redux/api/categories/categoriesApi';
import { useGetAllPostsQuery } from '@/redux/api/posts/postsApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function CategoriesPage() {
  const [search, setSearch] = useState('');
  
  // Fetch data
  const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategoriesQuery();
  const { data: allPosts = [] } = useGetAllPostsQuery();
  
  // Filter categories by search
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(search.toLowerCase()) ||
    category.slug.toLowerCase().includes(search.toLowerCase())
  );
  
  // Calculate post count for each category
  const getCategoryPostCount = (categoryId: string) => {
    return allPosts.filter(post => post.category_id === categoryId && post.status === 'published').length;
  };
  
  // Sort categories by post count
  const sortedCategories = [...filteredCategories].sort((a, b) => {
    return getCategoryPostCount(b.id) - getCategoryPostCount(a.id);
  });
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
          <p className="mt-2 text-sm text-gray-600">
            Explore content organized by topics
          </p>
        </div>
        
        {/* Search Bar */}
        <Card className="mb-6">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
              className="w-full pl-10 pr-4 py-2 border-0 focus:ring-0 text-gray-900"
            />
          </div>
        </Card>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{categories.length}</div>
              <div className="text-sm text-gray-500 mt-1">Total Categories</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{allPosts.filter(p => p.status === 'published').length}</div>
              <div className="text-sm text-gray-500 mt-1">Published Posts</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">
                {filteredCategories.length}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {search ? 'Matching' : 'Active'} Categories
              </div>
            </div>
          </Card>
        </div>
        
        {/* Categories Grid */}
        <div>
          {categoriesLoading ? (
            <Card className="p-8 text-center text-gray-500">
              Loading categories...
            </Card>
          ) : sortedCategories.length === 0 ? (
            <Card className="p-12 text-center">
              <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {search ? 'No categories found' : 'No categories yet'}
              </h3>
              <p className="text-gray-600 mb-4">
                {search
                  ? `No categories match "${search}". Try a different search term.`
                  : 'Categories will appear here once they are created.'}
              </p>
              {search && (
                <Button variant="ghost" onClick={() => setSearch('')}>
                  Clear Search
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedCategories.map((category) => {
                const postCount = getCategoryPostCount(category.id);
                
                return (
                  <Card key={category.id} className="hover:shadow-lg transition-shadow group">
                    <div className="flex flex-col h-full">
                      {/* Icon/Badge */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                          {category.name?.charAt(0)?.toUpperCase() || 'C'}
                        </div>
                        <Badge className="bg-gray-100 text-gray-700">
                          {postCount} {postCount === 1 ? 'post' : 'posts'}
                        </Badge>
                      </div>
                      
                      {/* Category Info */}
                      <div className="flex-1">
                        <Link href={`/categories/${category.id}`}>
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                            {category.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600">
                          {category.slug}
                        </p>
                      </div>
                      
                      {/* Actions */}
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <Link href={`/categories/${category.id}`} className="block">
                          <Button variant="ghost" size="sm" className="w-full">
                            <span>Browse Posts</span>
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
        
        {/* Popular Categories Section */}
        {!search && sortedCategories.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Most Popular</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sortedCategories.slice(0, 4).map((category, index) => {
                const postCount = getCategoryPostCount(category.id);
                
                return (
                  <Link key={category.id} href={`/categories/${category.id}`}>
                    <Card className="hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                            #{index + 1}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {category.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {postCount} {postCount === 1 ? 'post' : 'posts'}
                          </p>
                        </div>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Info Card */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Discover Content</h3>
              <p className="text-sm text-gray-700">
                Categories help you find content that interests you. Click on any category to explore related posts and discussions.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
