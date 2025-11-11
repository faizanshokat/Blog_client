'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGetAllTagsQuery } from '@/redux/api/tags/tagsApi';
import { useGetAllPostsQuery } from '@/redux/api/posts/postsApi';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';

export default function TagsPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'alphabetical' | 'recent'>('popular');
  
  // Fetch data
  const { data: tags = [], isLoading: tagsLoading } = useGetAllTagsQuery();
  const { data: allPosts = [] } = useGetAllPostsQuery();
  
  // Filter tags by search
  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(search.toLowerCase())
  );
  
  // Calculate usage count for each tag
  const getTagUsageCount = (tagName: string) => {
    return allPosts.filter(post => {
      if (!post.tags || post.status !== 'published') return false;
      // Tags might be PostTag objects, so we need to check tag_id matches
      return post.tags.some(t => {
        // If t has a tag object with tag_id
        if (typeof t === 'object' && 'tag_id' in t) {
          return tags.find(tag => tag.id === t.tag_id)?.name === tagName;
        }
        return t === tagName;
      });
    }).length;
  };
  
  // Sort tags
  const sortedTags = [...filteredTags].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return getTagUsageCount(b.name) - getTagUsageCount(a.name);
      case 'alphabetical':
        return a.name.localeCompare(b.name);
      case 'recent':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      default:
        return 0;
    }
  });
  
  // Get color for tag badge
  const getTagColor = (index: number) => {
    const colors = [
      'bg-blue-100 text-blue-800',
      'bg-green-100 text-green-800',
      'bg-purple-100 text-purple-800',
      'bg-pink-100 text-pink-800',
      'bg-yellow-100 text-yellow-800',
      'bg-indigo-100 text-indigo-800',
      'bg-red-100 text-red-800',
      'bg-orange-100 text-orange-800',
    ];
    return colors[index % colors.length];
  };
  
  // Tag gradient colors
  const tagGradients = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-blue-500',
    'from-yellow-500 to-orange-500',
    'from-teal-500 to-cyan-500',
    'from-rose-500 to-pink-500',
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 text-white mb-4 shadow-xl">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">Tags</h1>
          <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Browse content by tags and discover related topics across the platform
          </p>
        </div>
        
        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tags..."
              className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 dark:bg-gray-800 dark:text-white transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'alphabetical' | 'recent')}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-800 dark:text-white transition-all appearance-none bg-white"
            >
              <option value="popular">Most Popular</option>
              <option value="alphabetical">Alphabetical</option>
              <option value="recent">Recently Added</option>
            </select>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="text-center p-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <div className="text-4xl font-bold mb-1">{tags.length}</div>
              <div className="text-sm opacity-90">Total Tags</div>
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="text-center p-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-4xl font-bold mb-1">
                {tags.filter(tag => getTagUsageCount(tag.name) > 0).length}
              </div>
              <div className="text-sm opacity-90">Used Tags</div>
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-green-500 to-emerald-500 text-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
            <div className="text-center p-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </div>
              <div className="text-4xl font-bold mb-1">
                {filteredTags.length}
              </div>
              <div className="text-sm opacity-90">
                {search ? 'Matching' : 'Active'} Tags
              </div>
            </div>
          </Card>
        </div>
        
        {/* Tags Cloud/Grid */}
        <div>
          {tagsLoading ? (
            <Card className="p-12 text-center border-2 shadow-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white mb-4 animate-pulse">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg">Loading tags...</p>
            </Card>
          ) : sortedTags.length === 0 ? (
            <Card className="p-12 text-center border-2 shadow-xl">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {search ? 'No tags found' : 'No tags yet'}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
                {search
                  ? `No tags match "${search}". Try a different search term.`
                  : 'Tags will appear here once they are created.'}
              </p>
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Clear Search
                </button>
              )}
            </Card>
          ) : (
            <Card className="border-2 shadow-xl">
              <div className="flex flex-wrap gap-3">
                {sortedTags.map((tag, index) => {
                  const usageCount = getTagUsageCount(tag.name);
                  const gradient = tagGradients[index % tagGradients.length];
                  
                  return (
                    <Link key={tag.id} href={`/tags/${tag.id}`}>
                      <div className={`px-5 py-2.5 rounded-full bg-gradient-to-r ${gradient} text-white hover:shadow-lg hover:scale-105 transition-all cursor-pointer group`}>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                          </svg>
                          <span className="font-semibold">#{tag.name}</span>
                          {usageCount > 0 && (
                            <span className="px-2 py-0.5 bg-white/30 rounded-full text-xs font-bold">
                              {usageCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>
          )}
        </div>
        
        {/* Popular Tags Section */}
        {!search && sortedTags.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Trending Tags</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedTags.slice(0, 8).map((tag, index) => {
                const usageCount = getTagUsageCount(tag.name);
                const gradient = tagGradients[index % tagGradients.length];
                
                return (
                  <Link key={tag.id} href={`/tags/${tag.id}`}>
                    <Card className="hover:shadow-2xl transition-all group border-2 hover:scale-105">
                      <div className="flex flex-col items-center text-center p-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                          <span className="text-2xl font-bold text-white">
                            #{index + 1}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                          #{tag.name}
                        </h3>
                        <div className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="font-semibold">{usageCount} {usageCount === 1 ? 'post' : 'posts'}</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Tag Cloud Visualization */}
        {!search && sortedTags.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Tag Cloud</h2>
            </div>
            <Card className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 border-2 shadow-xl">
              <div className="flex flex-wrap gap-3 items-center justify-center p-8">
                {sortedTags.slice(0, 30).map((tag, index) => {
                  const usageCount = getTagUsageCount(tag.name);
                  const size = usageCount > 10 ? 'text-2xl' : usageCount > 5 ? 'text-xl' : 'text-base';
                  const gradient = tagGradients[index % tagGradients.length];
                  
                  return (
                    <Link key={tag.id} href={`/tags/${tag.id}`}>
                      <span className={`${size} bg-gradient-to-r ${gradient} text-white px-4 py-2 rounded-full font-bold hover:scale-110 hover:shadow-lg transition-all inline-block`}>
                        #{tag.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </div>
        )}
        
        {/* Info Card */}
        <Card className="mt-12 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-2 border-blue-200 dark:border-blue-800 shadow-xl">
          <div className="flex items-start gap-4 p-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex-shrink-0 shadow-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                About Tags
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </h3>
              <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                Tags help you discover related content across different categories. Click on any tag to see all posts tagged with it. Use the search bar to find specific tags or sort them by popularity, alphabetically, or by recent additions.
              </p>
            </div>
          </div>
        </Card>
        </div>
      </div>
      <Footer />
    </>
  );
}
