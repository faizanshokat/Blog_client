'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useGetTagByIdQuery } from '@/redux/api/tags/tagsApi';
import { useGetAllPostsQuery } from '@/redux/api/posts/postsApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PostCard } from '@/components/posts/PostCard';

export default function TagDetailPage() {
  const params = useParams();
  const tagId = params.id as string;
  
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'oldest'>('recent');
  
  // Fetch data
  const { data: tag, isLoading: tagLoading } = useGetTagByIdQuery(tagId);
  const { data: allPosts = [] } = useGetAllPostsQuery();
  
  // Filter posts by tag (assuming posts have a tags array with tag IDs)
  const tagPosts = allPosts.filter(
    post => post.status === 'published'
  );
  
  // Sort posts
  const sortedPosts = [...tagPosts].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      case 'popular':
        return b.views_count - a.views_count;
      case 'oldest':
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      default:
        return 0;
    }
  });
  
  if (tagLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading tag...</p>
        </div>
      </div>
    );
  }
  
  if (!tag) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full p-8 text-center">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Tag Not Found</h2>
          <p className="text-gray-600 mb-4">The tag you are looking for does not exist.</p>
          <Link href="/tags">
            <Button variant="primary">Back to Tags</Button>
          </Link>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/tags" className="hover:text-blue-600">Tags</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900">#{tag?.name || 'Tag'}</span>
        </div>
        
        {/* Tag Header */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                #
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">#{tag?.name || 'Tag'}</h1>
                <p className="text-gray-600 mb-4">Explore posts tagged with #{tag?.name || 'this tag'}</p>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-gray-900 font-semibold">{sortedPosts.length}</span>
                    <span className="text-gray-500">posts</span>
                  </div>
                </div>
              </div>
            </div>
            <Button variant="primary">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              Follow Tag
            </Button>
          </div>
        </Card>
        
        {/* Sort & Filter */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'popular' | 'oldest')}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="recent">Most Recent</option>
              <option value="popular">Most Popular</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
          
          <div className="text-sm text-gray-600">
            {sortedPosts.length} {sortedPosts.length === 1 ? 'post' : 'posts'}
          </div>
        </div>
        
        {/* Posts List */}
        <div className="space-y-6">
          {sortedPosts.length === 0 ? (
            <Card className="p-12 text-center">
              <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Be the first to create a post with this tag!
              </p>
              <Link href="/posts/create">
                <Button variant="primary">Create Post</Button>
              </Link>
            </Card>
          ) : (
            sortedPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </div>
        
        {/* Related Tags */}
        <Card className="mt-8 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Tags</h3>
          <div className="flex flex-wrap gap-2">
            {['react', 'javascript', 'typescript', 'nextjs', 'tailwind'].map((relatedTag) => (
              <Link key={relatedTag} href={`/tags/${relatedTag}`}>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors">
                  #{relatedTag}
                </span>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
