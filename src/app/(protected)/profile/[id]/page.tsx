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
  
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  };
  
  if (userLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full p-8 text-center">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">User Not Found</h2>
          <p className="text-gray-600 mb-4">The user profile you are looking for does not exist.</p>
          <Link href="/dashboard">
            <Button variant="primary">Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                {user.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{user.username}</h1>
                  <p className="text-gray-600 mt-1">{user.email}</p>
                </div>
                
                <Link href={`/profile/${userId}/edit`}>
                  <Button variant="ghost" size="sm">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Profile
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Joined {formatDate(user.created_at)}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{userPosts.length}</div>
              <div className="text-sm text-gray-500">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{userQuestions.length}</div>
              <div className="text-sm text-gray-500">Questions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{userAnswers.length}</div>
              <div className="text-sm text-gray-500">Answers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{totalViews.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Total Views</div>
            </div>
          </div>
        </Card>
        
        {/* Tabs */}
        <Card className="mb-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('posts')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === 'posts'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Posts ({userPosts.length})
            </button>
            <button
              onClick={() => setActiveTab('questions')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === 'questions'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Questions ({userQuestions.length})
            </button>
            <button
              onClick={() => setActiveTab('answers')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === 'answers'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Answers ({userAnswers.length})
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === 'about'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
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
                <Card className="p-12 text-center">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-gray-600">No posts yet</p>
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
                <Card className="p-12 text-center">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600">No questions yet</p>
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
                <Card className="p-12 text-center">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  <p className="text-gray-600">No answers yet</p>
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
