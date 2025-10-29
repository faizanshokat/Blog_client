'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function BookmarksPage() {
  
  // State for filter
  const [filter, setFilter] = useState<'all' | 'posts' | 'questions'>('all');
  
  // Mock data - In real app, this would come from Redux
  const bookmarkedPosts: Array<{
    id: string;
    title: string;
    content: string;
    created_at: string;
    user?: { name: string };
    views_count: number;
    likes_count: number;
  }> = [];
  
  const bookmarkedQuestions: Array<{
    id: string;
    title: string;
    created_at: string;
    user?: { name: string };
    views_count: number;
    answers_count: number;
  }> = [];
  
  const allBookmarks = [
    ...bookmarkedPosts.map(p => ({ ...p, type: 'post' as const })),
    ...bookmarkedQuestions.map(q => ({ ...q, type: 'question' as const })),
  ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  
  const filteredBookmarks = allBookmarks.filter(item => {
    if (filter === 'all') return true;
    return item.type === (filter === 'posts' ? 'post' : 'question');
  });
  
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-yellow-50 to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br from-yellow-500 to-amber-600 text-white mb-4 shadow-xl">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">Bookmarks</h1>
          <p className="text-base text-gray-600 dark:text-gray-300">
            Your saved posts and questions for later reference
          </p>
        </div>
        
        {/* Filter Tabs */}
        <Card className="mb-8 border-2 shadow-xl">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              All ({allBookmarks.length})
            </button>
            <button
              onClick={() => setFilter('posts')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                filter === 'posts'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Posts ({bookmarkedPosts.length})
            </button>
            <button
              onClick={() => setFilter('questions')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                filter === 'questions'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Questions ({bookmarkedQuestions.length})
            </button>
          </div>
        </Card>
        
        {/* Bookmarks List */}
        <div className="space-y-4">
          {filteredBookmarks.length === 0 ? (
            <Card className="p-12 text-center border-2 shadow-xl">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-yellow-100 to-amber-100 dark:from-yellow-900/20 dark:to-amber-900/20 mb-6">
                <svg className="w-12 h-12 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                No bookmarks yet
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
                Save posts and questions that you want to read later or reference again.
                Click the bookmark icon on any post or question to add it here.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/posts">
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-xl transition-all hover:scale-105">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Browse Posts
                  </button>
                </Link>
                <Link href="/questions">
                  <button className="inline-flex items-center gap-2 px-6 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Browse Questions
                  </button>
                </Link>
              </div>
            </Card>
          ) : (
            filteredBookmarks.map((item) => (
              <Card key={`${item.type}-${item.id}`} className="hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  {/* Type Badge */}
                  <div className="flex-shrink-0 mt-1">
                    <Badge
                      className={
                        item.type === 'post'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-green-100 text-green-800'
                      }
                    >
                      {item.type === 'post' ? (
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                      {item.type}
                    </Badge>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={item.type === 'post' ? `/posts/${item.id}` : `/questions/${item.id}`}
                      className="group"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                        {item.title}
                      </h3>
                    </Link>
                    
                    {item.type === 'post' && (
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {item.content?.replace(/<[^>]*>/g, '').substring(0, 200)}...
                      </p>
                    )}
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>{item.user?.name || 'Anonymous'}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{formatDate(item.created_at)}</span>
                      </div>
                      
                      {item.type === 'post' && (
                        <>
                          <span>•</span>
                          <span>{item.views_count} views</span>
                          <span>•</span>
                          <span>{item.likes_count} likes</span>
                        </>
                      )}
                      
                      {item.type === 'question' && (
                        <>
                          <span>•</span>
                          <span>{item.answers_count} answers</span>
                          <span>•</span>
                          <span>{item.views_count} views</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Link
                      href={item.type === 'post' ? `/posts/${item.id}` : `/questions/${item.id}`}
                    >
                      <Button variant="ghost" size="sm">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        View
                      </Button>
                    </Link>
                    
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
        
        {/* Info Card */}
        {filteredBookmarks.length > 0 && (
          <Card className="mt-8 bg-blue-50 border-blue-200">
            <div className="flex items-start gap-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Tip</h3>
                <p className="text-sm text-gray-700">
                  Bookmarks are saved to your account and accessible from any device. Keep your reading list organized!
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
