'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGetAllTagsQuery } from '@/redux/api/tags/tagsApi';
import { useGetAllPostsQuery } from '@/redux/api/posts/postsApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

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
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tags</h1>
          <p className="mt-2 text-sm text-gray-600">
            Browse content by tags and discover related topics
          </p>
        </div>
        
        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card>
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
                placeholder="Search tags..."
                className="w-full pl-10 pr-4 py-2 border-0 focus:ring-0 text-gray-900"
              />
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'popular' | 'alphabetical' | 'recent')}
                className="flex-1 px-3 py-2 border-0 focus:ring-0 text-gray-900"
              >
                <option value="popular">Most Popular</option>
                <option value="alphabetical">Alphabetical</option>
                <option value="recent">Recently Added</option>
              </select>
            </div>
          </Card>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{tags.length}</div>
              <div className="text-sm text-gray-500 mt-1">Total Tags</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">
                {tags.filter(tag => getTagUsageCount(tag.name) > 0).length}
              </div>
              <div className="text-sm text-gray-500 mt-1">Used Tags</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">
                {filteredTags.length}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {search ? 'Matching' : 'Active'} Tags
              </div>
            </div>
          </Card>
        </div>
        
        {/* Tags Cloud/Grid */}
        <div>
          {tagsLoading ? (
            <Card className="p-8 text-center text-gray-500">
              Loading tags...
            </Card>
          ) : sortedTags.length === 0 ? (
            <Card className="p-12 text-center">
              <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {search ? 'No tags found' : 'No tags yet'}
              </h3>
              <p className="text-gray-600 mb-4">
                {search
                  ? `No tags match "${search}". Try a different search term.`
                  : 'Tags will appear here once they are created.'}
              </p>
              {search && (
                <Button variant="ghost" onClick={() => setSearch('')}>
                  Clear Search
                </Button>
              )}
            </Card>
          ) : (
            <Card>
              <div className="flex flex-wrap gap-3">
                {sortedTags.map((tag, index) => {
                  const usageCount = getTagUsageCount(tag.name);
                  const fontSize = usageCount > 10 ? 'text-lg' : usageCount > 5 ? 'text-base' : 'text-sm';
                  
                  return (
                    <Link key={tag.id} href={`/tags/${tag.id}`}>
                      <div className={`px-4 py-2 rounded-full ${getTagColor(index)} hover:shadow-md transition-all cursor-pointer group`}>
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${fontSize}`}>#{tag.name}</span>
                          {usageCount > 0 && (
                            <Badge className="bg-white/50 text-inherit text-xs">
                              {usageCount}
                            </Badge>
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Tags</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sortedTags.slice(0, 8).map((tag, index) => {
                const usageCount = getTagUsageCount(tag.name);
                
                return (
                  <Link key={tag.id} href={`/tags/${tag.id}`}>
                    <Card className="hover:shadow-lg transition-shadow group">
                      <div className="flex flex-col items-center text-center p-2">
                        <div className={`w-12 h-12 rounded-full ${getTagColor(index)} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                          <span className="text-xl font-bold">
                            #{index + 1}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          #{tag.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {usageCount} {usageCount === 1 ? 'post' : 'posts'}
                        </p>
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tag Cloud</h2>
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
              <div className="flex flex-wrap gap-2 items-center justify-center p-4">
                {sortedTags.slice(0, 30).map((tag, index) => {
                  const usageCount = getTagUsageCount(tag.name);
                  const size = usageCount > 10 ? 'text-2xl' : usageCount > 5 ? 'text-xl' : 'text-base';
                  
                  return (
                    <Link key={tag.id} href={`/tags/${tag.id}`}>
                      <span className={`${size} ${getTagColor(index)} px-3 py-1 rounded-full font-medium hover:scale-110 transition-transform inline-block`}>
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
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">About Tags</h3>
              <p className="text-sm text-gray-700">
                Tags help you discover related content across different categories. Click on any tag to see all posts tagged with it.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
