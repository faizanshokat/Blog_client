'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

// Mock data - replace with actual API calls
const mockFollowers = [
  { id: '1', username: 'john_doe', email: 'john@example.com', followedAt: '2024-01-15', postsCount: 45, followersCount: 230 },
  { id: '2', username: 'jane_smith', email: 'jane@example.com', followedAt: '2024-01-10', postsCount: 32, followersCount: 180 },
  { id: '3', username: 'mike_wilson', email: 'mike@example.com', followedAt: '2024-01-05', postsCount: 28, followersCount: 150 },
];

const mockFollowing = [
  { id: '4', username: 'sarah_jones', email: 'sarah@example.com', followedAt: '2024-01-20', postsCount: 52, followersCount: 340 },
  { id: '5', username: 'alex_brown', email: 'alex@example.com', followedAt: '2024-01-18', postsCount: 38, followersCount: 210 },
];

export default function FollowersPage() {
  const [activeTab, setActiveTab] = useState<'followers' | 'following'>('followers');
  const [searchQuery, setSearchQuery] = useState('');
  
  const currentList = activeTab === 'followers' ? mockFollowers : mockFollowing;
  const filteredList = currentList.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleUnfollow = (userId: string) => {
    const sanitizedId = encodeURIComponent(userId);
    console.log('Unfollow user:', sanitizedId);
  };
  
  const handleFollow = (userId: string) => {
    const sanitizedId = encodeURIComponent(userId);
    console.log('Follow user:', sanitizedId);
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Followers & Following</h1>
          <p className="mt-2 text-sm text-gray-600">
            Manage your connections and network
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{mockFollowers.length}</div>
              <div className="text-sm text-gray-500 mt-1">Followers</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{mockFollowing.length}</div>
              <div className="text-sm text-gray-500 mt-1">Following</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">
                {Math.round((mockFollowers.length / (mockFollowing.length || 1)) * 100)}%
              </div>
              <div className="text-sm text-gray-500 mt-1">Engagement Rate</div>
            </div>
          </Card>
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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by username or email..."
              className="w-full pl-10 pr-4 py-2 border-0 focus:ring-0 text-gray-900"
            />
          </div>
        </Card>
        
        {/* Tabs */}
        <Card className="mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('followers')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'followers'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Followers ({mockFollowers.length})
            </button>
            <button
              onClick={() => setActiveTab('following')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'following'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Following ({mockFollowing.length})
            </button>
          </div>
        </Card>
        
        {/* User List */}
        <div className="space-y-4">
          {filteredList.length === 0 ? (
            <Card className="p-12 text-center">
              <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No {activeTab === 'followers' ? 'followers' : 'following'} found
              </h3>
              <p className="text-gray-600">
                {searchQuery
                  ? `No users match "${searchQuery}"`
                  : activeTab === 'followers'
                  ? 'You don\'t have any followers yet'
                  : 'You\'re not following anyone yet'}
              </p>
            </Card>
          ) : (
            filteredList.map((user) => (
              <Card key={user.id} className="hover:shadow-md transition-shadow">
                <div className="flex items-center gap-6">
                  {/* Avatar */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    {user.username?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  
                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/profile/${user.id}`}>
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                        @{user.username}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>{user.postsCount} posts</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>{user.followersCount} followers</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Meta & Actions */}
                  <div className="flex flex-col items-end gap-2">
                    <Badge className="bg-gray-100 text-gray-700">
                      Since {formatDate(user.followedAt)}
                    </Badge>
                    {activeTab === 'followers' ? (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleFollow(user.id)}
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Follow Back
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUnfollow(user.id)}
                      >
                        Following
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
        
        {/* Suggestions */}
        {activeTab === 'following' && (
          <Card className="mt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Suggested Users to Follow</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      U{i}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900">user_{i}</h4>
                      <p className="text-sm text-gray-500 truncate">user{i}@example.com</p>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" className="w-full">
                    Follow
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
