'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useGetUserByIdQuery } from '@/redux/api/users/userApi';
import { useGetAllPostsQuery } from '@/redux/api/posts/postsApi';
import { useGetAllQuestionsQuery } from '@/redux/api/questions/questionsApi';
import { useGetAllAnswersQuery } from '@/redux/api/answers/answersApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PostCard } from '@/components/posts/PostCard';

export default function UserProfilePage() {
  const params = useParams();
  const userId = params.id as string;
  
  // State
  const [activeTab, setActiveTab] = useState<'posts' | 'questions' | 'answers' | 'about'>('posts');
  
  // Fetch user data
  const { data: user, isLoading: userLoading } = useGetUserByIdQuery(userId);
  const { data: allPosts = [] } = useGetAllPostsQuery();
  const { data: allQuestions = [] } = useGetAllQuestionsQuery();
  const { data: allAnswers = [] } = useGetAllAnswersQuery();
  
  // Filter user's content
  const userPosts = allPosts.filter(post => post.user_id === userId);
  const userQuestions = allQuestions.filter(q => q.user_id === userId);
  const userAnswers = allAnswers.filter(a => a.user_id === userId);
  
  // Calculate stats
  const totalViews = userPosts.reduce((sum, post) => sum + post.views_count, 0);
  const totalLikes = userPosts.reduce((sum, post) => sum + post.likes_count, 0);
  const publishedPosts = userPosts.filter(p => p.status === 'published').length;
  
  const formatDate = (dateString: string | Date | null | undefined) => {
    if (!dateString) return 'Unknown';
    
    const date = new Date(dateString);
    
    // Check if date is invalid
    if (isNaN(date.getTime())) return 'Unknown';
    
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  };
  
  if (userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white mb-4 animate-pulse">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">Loading profile...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <Card className="max-w-md w-full p-12 text-center border-2 shadow-xl">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">User Not Found</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">The user profile you are looking for does not exist.</p>
          <Link href="/dashboard">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-xl transition-all hover:scale-105">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </button>
          </Link>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 border-2 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl">
                {user.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">{user.username}</h1>
                  <div className="flex items-center gap-2 text-base text-gray-600 dark:text-gray-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {user.email}
                  </div>
                </div>
                
                <Link href={`/profile/${userId}/edit`}>
                  <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-xl transition-all hover:scale-105">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Profile
                  </button>
                </Link>
              </div>
              
              <div className="flex items-center gap-2 mt-4 px-4 py-2 bg-white/50 dark:bg-gray-800/50 rounded-xl inline-flex">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Joined {formatDate(user.created_at)}</span>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
              <div className="text-3xl font-bold mb-1">{userPosts.length}</div>
              <div className="text-sm opacity-90">Posts</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg">
              <div className="text-3xl font-bold mb-1">{userQuestions.length}</div>
              <div className="text-sm opacity-90">Questions</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg">
              <div className="text-3xl font-bold mb-1">{userAnswers.length}</div>
              <div className="text-sm opacity-90">Answers</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg">
              <div className="text-3xl font-bold mb-1">{totalViews.toLocaleString()}</div>
              <div className="text-sm opacity-90">Total Views</div>
            </div>
          </div>
        </Card>
        
        {/* Tabs */}
        <Card className="mb-8 border-2 shadow-xl">
          <div className="flex items-center gap-3 overflow-x-auto">
            <button
              onClick={() => setActiveTab('posts')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'posts'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Posts ({userPosts.length})
            </button>
            <button
              onClick={() => setActiveTab('questions')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'questions'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Questions ({userQuestions.length})
            </button>
            <button
              onClick={() => setActiveTab('answers')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'answers'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Answers ({userAnswers.length})
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'about'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              About
            </button>
          </div>
        </Card>
        
        {/* Tab Content */}
        <div>
          {/* Posts Tab */}
          {activeTab === 'posts' && (
            <div className="space-y-4">
              {userPosts.length === 0 ? (
                <Card className="p-12 text-center border-2 shadow-xl">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 mb-6">
                    <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No posts yet</h3>
                  <p className="text-gray-600 dark:text-gray-300">Start creating content to see it here</p>
                </Card>
              ) : (
                userPosts.map(post => <PostCard key={post.id} post={post} />)
              )}
            </div>
          )}
          
          {/* Questions Tab */}
          {activeTab === 'questions' && (
            <div className="space-y-4">
              {userQuestions.length === 0 ? (
                <Card className="p-12 text-center border-2 shadow-xl">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 mb-6">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No questions yet</h3>
                  <p className="text-gray-600 dark:text-gray-300">Ask your first question to get started</p>
                </Card>
              ) : (
                userQuestions.map(question => (
                  <Card key={question.id} className="hover:shadow-md transition-shadow">
                    <Link href={`/questions/${question.id}`}>
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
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
                        question.status === 'closed' ? 'bg-gray-100 text-gray-800' :
                        'bg-yellow-100 text-yellow-800'
                      }>
                        {question.status}
                      </Badge>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}
          
          {/* Answers Tab */}
          {activeTab === 'answers' && (
            <div className="space-y-4">
              {userAnswers.length === 0 ? (
                <Card className="p-12 text-center border-2 shadow-xl">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 mb-6">
                    <svg className="w-10 h-10 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No answers yet</h3>
                  <p className="text-gray-600 dark:text-gray-300">Help others by answering their questions</p>
                </Card>
              ) : (
                userAnswers.map(answer => (
                  <Card key={answer.id} className="hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-lg font-bold text-gray-900">{answer.votes_count}</div>
                        <div className="text-xs text-gray-500">votes</div>
                        {answer.is_accepted && (
                          <svg className="w-5 h-5 text-green-600 mt-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="prose max-w-none text-gray-700 mb-3">
                          <div dangerouslySetInnerHTML={{ __html: answer.content.substring(0, 200) + '...' }} />
                        </div>
                        <Link href={`/questions/${answer.question_id}`}>
                          <Button variant="ghost" size="sm">
                            View Question →
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}
          
          {/* About Tab */}
          {activeTab === 'about' && (
            <Card>
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Activity Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{publishedPosts}</div>
                      <div className="text-sm text-gray-600">Published Posts</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{totalLikes}</div>
                      <div className="text-sm text-gray-600">Total Likes</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Member Since</h3>
                  <p className="text-gray-700">{formatDate(user.created_at)}</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
