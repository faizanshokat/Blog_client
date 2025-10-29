'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useGetAllPostsQuery } from '@/redux/api/posts/postsApi';
import { useGetAllQuestionsQuery } from '@/redux/api/questions/questionsApi';
import { useGetAllCategoriesQuery } from '@/redux/api/categories/categoriesApi';
import { useGetAllTagsQuery } from '@/redux/api/tags/tagsApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PostCard } from '@/components/posts/PostCard';

export function SearchContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(queryParam);
  const [activeTab, setActiveTab] = useState<'all' | 'posts' | 'questions' | 'categories' | 'tags'>('all');
  
  // Fetch data
  const { data: posts = [] } = useGetAllPostsQuery();
  const { data: questions = [] } = useGetAllQuestionsQuery();
  const { data: categories = [] } = useGetAllCategoriesQuery();
  const { data: tags = [] } = useGetAllTagsQuery();
  
  // Filter results
  const searchLower = query.toLowerCase();
  
  const filteredPosts = posts.filter(post =>
    post.status === 'published' && (
      post.title.toLowerCase().includes(searchLower) ||
      post.content.toLowerCase().includes(searchLower)
    )
  );
  
  const filteredQuestions = questions.filter(q =>
    q.title.toLowerCase().includes(searchLower) ||
    q.content.toLowerCase().includes(searchLower)
  );
  
  const filteredCategories = categories.filter(c =>
    c.name.toLowerCase().includes(searchLower) ||
    c.slug.toLowerCase().includes(searchLower)
  );
  
  const filteredTags = tags.filter(t =>
    t.name.toLowerCase().includes(searchLower)
  );
  
  const totalResults = filteredPosts.length + filteredQuestions.length + filteredCategories.length + filteredTags.length;
  
  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-cyan-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white mb-4 shadow-xl">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Search</h1>
          
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts, questions, categories, tags..."
              className="w-full pl-14 pr-6 py-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 dark:bg-gray-800 dark:text-white transition-all text-lg"
              autoFocus
            />
          </div>
        </div>
        
        {query && (
          <>
            {/* Results Summary */}
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span className="font-bold text-lg">{totalResults}</span>
                <span>results for</span>
                <span className="font-bold">&quot;{query}&quot;</span>
              </div>
            </div>
            
            {/* Tabs */}
            <Card className="mb-8 border-2 shadow-xl">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'all'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  All ({totalResults})
                </button>
                <button
                  onClick={() => setActiveTab('posts')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'posts'
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Posts ({filteredPosts.length})
                </button>
                <button
                  onClick={() => setActiveTab('questions')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'questions'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Questions ({filteredQuestions.length})
                </button>
                <button
                  onClick={() => setActiveTab('categories')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'categories'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Categories ({filteredCategories.length})
                </button>
                <button
                  onClick={() => setActiveTab('tags')}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                    activeTab === 'tags'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg scale-105'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Tags ({filteredTags.length})
                </button>
              </div>
            </Card>
            
            {/* Results */}
            <div className="space-y-6">
              {/* All Tab */}
              {activeTab === 'all' && (
                <>
                  {totalResults === 0 ? (
                    <Card className="p-12 text-center border-2 shadow-xl">
                      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/20 dark:to-blue-900/20 mb-6">
                        <svg className="w-12 h-12 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No results found</h3>
                      <p className="text-base text-gray-600 dark:text-gray-300">Try adjusting your search terms or browse our content</p>
                    </Card>
                  ) : (
                    <>
                      {filteredPosts.length > 0 && (
                        <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-4">Posts ({filteredPosts.length})</h2>
                          {filteredPosts.slice(0, 3).map(post => (
                            <div key={post.id} className="mb-4">
                              <PostCard post={post} />
                            </div>
                          ))}
                          {filteredPosts.length > 3 && (
                            <Button variant="ghost" onClick={() => setActiveTab('posts')}>
                              View all {filteredPosts.length} posts →
                            </Button>
                          )}
                        </div>
                      )}
                      
                      {filteredQuestions.length > 0 && (
                        <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-4">Questions ({filteredQuestions.length})</h2>
                          {filteredQuestions.slice(0, 3).map(question => (
                            <Card key={question.id} className="mb-4 hover:shadow-md transition-shadow">
                              <Link href={`/questions/${question.id}`}>
                                <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-2">
                                  {question.title}
                                </h3>
                              </Link>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span>{question.answers_count} answers</span>
                                <span>•</span>
                                <span>{question.views_count} views</span>
                                <span>•</span>
                                <Badge className={
                                  question.status === 'open' ? 'bg-green-100 text-green-800' :
                                  'bg-gray-100 text-gray-800'
                                }>
                                  {question.status}
                                </Badge>
                              </div>
                            </Card>
                          ))}
                          {filteredQuestions.length > 3 && (
                            <Button variant="ghost" onClick={() => setActiveTab('questions')}>
                              View all {filteredQuestions.length} questions →
                            </Button>
                          )}
                        </div>
                      )}
                      
                      {filteredCategories.length > 0 && (
                        <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-4">Categories ({filteredCategories.length})</h2>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredCategories.map(category => (
                              <Link key={category.id} href={`/categories/${category.id}`}>
                                <Card className="hover:shadow-md transition-shadow">
                                  <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                                      {category.name?.charAt(0)?.toUpperCase() || 'C'}
                                    </div>
                                    <div className="flex-1">
                                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                                      <p className="text-sm text-gray-500">{category.posts_count} posts</p>
                                    </div>
                                  </div>
                                </Card>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {filteredTags.length > 0 && (
                        <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-4">Tags ({filteredTags.length})</h2>
                          <Card>
                            <div className="flex flex-wrap gap-2">
                              {filteredTags.map(tag => (
                                <Link key={tag.id} href={`/tags/${tag.id}`}>
                                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors">
                                    #{tag.name}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </Card>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
              
              {/* Posts Tab */}
              {activeTab === 'posts' && (
                <>
                  {filteredPosts.length === 0 ? (
                    <Card className="p-12 text-center">
                      <p className="text-gray-600">No posts found for &quot;{query}&quot;</p>
                    </Card>
                  ) : (
                    filteredPosts.map(post => (
                      <PostCard key={post.id} post={post} />
                    ))
                  )}
                </>
              )}
              
              {/* Questions Tab */}
              {activeTab === 'questions' && (
                <>
                  {filteredQuestions.length === 0 ? (
                    <Card className="p-12 text-center">
                      <p className="text-gray-600">No questions found for &quot;{query}&quot;</p>
                    </Card>
                  ) : (
                    filteredQuestions.map(question => (
                      <Card key={question.id} className="hover:shadow-md transition-shadow">
                        <Link href={`/questions/${question.id}`}>
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-2">
                            {question.title}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{question.answers_count} answers</span>
                          <span>•</span>
                          <span>{question.views_count} views</span>
                          <span>•</span>
                          <Badge className={
                            question.status === 'open' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }>
                            {question.status}
                          </Badge>
                        </div>
                      </Card>
                    ))
                  )}
                </>
              )}
              
              {/* Categories Tab */}
              {activeTab === 'categories' && (
                <>
                  {filteredCategories.length === 0 ? (
                    <Card className="p-12 text-center">
                      <p className="text-gray-600">No categories found for &quot;{query}&quot;</p>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredCategories.map(category => (
                        <Link key={category.id} href={`/categories/${category.id}`}>
                          <Card className="hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                                {category.name?.charAt(0)?.toUpperCase() || 'C'}
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-gray-900">{category.name}</h3>
                                <p className="text-sm text-gray-500">{category.posts_count} posts</p>
                              </div>
                            </div>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
              
              {/* Tags Tab */}
              {activeTab === 'tags' && (
                <>
                  {filteredTags.length === 0 ? (
                    <Card className="p-12 text-center">
                      <p className="text-gray-600">No tags found for &quot;{query}&quot;</p>
                    </Card>
                  ) : (
                    <Card>
                      <div className="flex flex-wrap gap-2">
                        {filteredTags.map(tag => (
                          <Link key={tag.id} href={`/tags/${tag.id}`}>
                            <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors">
                              #{tag.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </Card>
                  )}
                </>
              )}
            </div>
          </>
        )}
        
        {!query && (
          <Card className="p-12 text-center border-2 shadow-xl">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/20 dark:to-blue-900/20 mb-6">
              <svg className="w-12 h-12 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Start searching</h3>
            <p className="text-base text-gray-600 dark:text-gray-300">Enter a search term to find posts, questions, categories, and tags</p>
          </Card>
        )}
      </div>
    </div>
  );
}
