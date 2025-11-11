"use client";
import Link from "next/link";
import { PostCard } from "@/components/posts/PostCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { FileText, CheckCircle, Edit3, Eye, Heart, Plus, Sparkles, TrendingUp, Clock } from "lucide-react";
import { useEffect } from "react";
import { useGetUserPostsQuery } from "@/redux/api/users/userApi";
import { useAppSelector } from "@/redux/hooks";
import { selectUserId } from "@/redux/selectors/auth/auth.selectors";




export default function DashboardPage() {
  // Fetch data
  // const { data: posts = [], isLoading: postsLoading } = useGetAllPostsQuery();

  const userId = useAppSelector(selectUserId);

  // Only fetch when we have userId
  const {
    data: posts = [],
    isLoading: postsLoading,
    isFetching,
    refetch,
  } = useGetUserPostsQuery(
    userId as string,
    { 
      skip: !userId,
      pollingInterval: 5000,
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    }
  );

  // Refetch when userId changes
  useEffect(() => {
    if (userId) {
      refetch();
    }
  }, [userId, refetch]);

  // If no userId → user not logged in / invalid token
  if (!userId) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md px-8 py-6 rounded-2xl shadow-xl text-center space-y-3">
            <Sparkles className="w-10 h-10 mx-auto text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Please log in to view your posts
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              We couldn&apos;t detect a valid session. Sign in and we&apos;ll
              show stats for your posts only.
            </p>
            <Link
              href="/auth/login"
              className="inline-flex mt-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-medium hover:shadow-lg hover:scale-105 transition-all"
            >
              Go to Login
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }


  // Calculate stats
  const publishedPosts = posts.filter((post) => post.status === "published");
  const draftPosts = posts.filter((post) => post.status === "draft");
  const totalViews = posts.reduce((sum, post) => sum + post.views_count, 0);
  const totalLikes = posts.reduce((sum, post) => sum + post.likes_count, 0);

  // Recent posts (last 5)
  const recentPosts = [...posts]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  const stats = [
    { label: "Total Posts", value: postsLoading ? 0 : posts.length, icon: FileText, gradient: "from-blue-500 to-cyan-500" },
    { label: "Published", value: postsLoading ? 0 : publishedPosts.length, icon: CheckCircle, gradient: "from-green-500 to-emerald-500" },
    { label: "Drafts", value: postsLoading ? 0 : draftPosts.length, icon: Edit3, gradient: "from-yellow-500 to-orange-500" },
    { label: "Total Views", value: postsLoading ? 0 : totalViews, icon: Eye, gradient: "from-purple-500 to-pink-500" },
    { label: "Total Likes", value: postsLoading ? 0 : totalLikes, icon: Heart, gradient: "from-red-500 to-rose-500" },
  ];

  const quickActions = [
    { label: "New Post", description: "Create a new blog post", icon: Plus, link: "/posts/create", gradient: "from-blue-500 to-cyan-500" },
    { label: "View Drafts", description: "Continue editing", icon: Edit3, link: "/drafts", gradient: "from-yellow-500 to-orange-500" },
    { label: "Analytics", description: "View insights", icon: TrendingUp, link: "/analytics", gradient: "from-purple-500 to-pink-500" },
  ];

  if (postsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600 dark:text-gray-400 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Sparkles className="w-10 h-10 text-yellow-500 animate-pulse" />
              Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Welcome back! Here&#39;s your overview</p>
          </div>
          <Link href="/posts/create" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Create Post
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${stat.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <Link key={idx} href={action.link} className="group">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{action.label}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{action.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Posts */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-7 h-7 text-green-500" />
                Recent Posts
              </h2>
              <Link href="/posts" className="text-blue-600 dark:text-blue-400 hover:underline font-medium flex items-center gap-1">
                View all
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            {recentPosts.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center shadow-lg">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">No posts yet. Create your first post!</p>
                <Link href="/posts/create" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                  <Plus className="w-5 h-5" />
                  Create Post
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>

          {/* Activity Summary */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Clock className="w-7 h-7 text-purple-500" />
                Activity
              </h2>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">Posts</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{publishedPosts.length} published, {draftPosts.length} drafts</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{posts.length}</span>
                </div>

                <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">Total Views</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Across all posts</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{totalViews.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">Total Likes</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Across all posts</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{totalLikes.toLocaleString()}</span>
                </div>
              </div>
            </div>


          </div>
        </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
