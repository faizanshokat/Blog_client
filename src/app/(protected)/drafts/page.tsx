'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGetAllDraftsQuery, useDeleteDraftMutation, useConvertDraftToPostMutation } from '@/redux/api/drafts/draftsApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ConfirmDialog } from '@/components/posts/ConfirmDialog';
import toast from 'react-hot-toast';

export default function DraftsPage() {
  // State
  const [sortBy, setSortBy] = useState<'recent' | 'oldest' | 'title'>('recent');
  const [deleteDraftId, setDeleteDraftId] = useState<string | null>(null);
  const [publishDraftId, setPublishDraftId] = useState<string | null>(null);
  
  // Fetch drafts
  const { data: drafts = [], isLoading } = useGetAllDraftsQuery();
  const [deleteDraft, { isLoading: isDeleting }] = useDeleteDraftMutation();
  const [convertDraftToPost, { isLoading: isPublishing }] = useConvertDraftToPostMutation();
  
  // Sort drafts
  const sortedDrafts = [...drafts].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      case 'oldest':
        return new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
      case 'title':
        return (a.title || '').localeCompare(b.title || '');
      default:
        return 0;
    }
  });
  
  const handleDeleteDraft = async () => {
    if (!deleteDraftId) return;
    
    try {
      await deleteDraft(deleteDraftId).unwrap();
      toast.success('Draft deleted successfully');
      setDeleteDraftId(null);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      toast.error(`Failed to delete draft: ${message}`);
    }
  };
  
  const handlePublishDraft = async () => {
    if (!publishDraftId) return;
    
    try {
      const draft = drafts.find(d => d.id === publishDraftId);
      if (!draft) {
        toast.error('Draft not found');
        return;
      }
      
      const slug = (draft.title || 'untitled').toLowerCase().replace(/\s+/g, '-');
      
      await convertDraftToPost({
        draftId: publishDraftId,
        publishData: {
          slug,
          status: 'published',
          published_at: new Date().toISOString(),
        },
      }).unwrap();
      
      toast.success('Draft published successfully');
      setPublishDraftId(null);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      toast.error(`Failed to publish draft: ${message}`);
    }
  };
  
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };
  
  const getWordCount = (content: string) => {
    return content.replace(/<[^>]*>/g, '').trim().split(/\s+/).length;
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Drafts</h1>
            <p className="mt-2 text-sm text-gray-600">
              Continue working on your unfinished posts
            </p>
          </div>
          <Link href="/posts/create" className="mt-4 sm:mt-0">
            <Button variant="primary">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Draft
            </Button>
          </Link>
        </div>
        
        {/* Sort & Stats */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'oldest' | 'title')}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="recent">Recently Updated</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
          
          {!isLoading && (
            <div className="text-sm text-gray-600">
              {sortedDrafts.length} {sortedDrafts.length === 1 ? 'draft' : 'drafts'}
            </div>
          )}
        </div>
        
        {/* Drafts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <Card className="p-8 text-center text-gray-500 col-span-full">
              Loading drafts...
            </Card>
          ) : sortedDrafts.length === 0 ? (
            <Card className="p-12 text-center col-span-full">
              <svg
                className="w-20 h-20 mx-auto text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No drafts yet
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Start writing and your drafts will be saved automatically. You can come back to finish them anytime.
              </p>
              <Link href="/posts/create">
                <Button variant="primary">
                  Create Your First Draft
                </Button>
              </Link>
            </Card>
          ) : (
            sortedDrafts.map((draft) => (
              <Card key={draft.id} className="hover:shadow-lg transition-all group">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <Badge className="bg-yellow-100 text-yellow-800">
                      Draft
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {formatDate(draft.updated_at)}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <Link href={`/posts/${draft.id}/edit`}>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                      {draft.title || 'Untitled Draft'}
                    </h3>
                  </Link>
                  
                  {/* Content Preview */}
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4 flex-1">
                    {(draft.content || '').replace(/<[^>]*>/g, '').substring(0, 150)}...
                  </p>
                  
                  {/* Metadata */}
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{getWordCount(draft.content || '')} words</span>
                    </div>
                    {draft.category && (
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        <span>{draft.category.name}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Link href={`/posts/${draft.id}/edit`} className="flex-1">
                      <Button variant="primary" size="sm" className="w-full">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </Button>
                    </Link>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setPublishDraftId(draft.id)}
                      className="text-green-600 hover:text-green-700 hover:bg-green-50"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteDraftId(draft.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
        
        {/* Tips Card */}
        {sortedDrafts.length > 0 && (
          <Card className="mt-8 bg-blue-50 border-blue-200">
            <div className="flex items-start gap-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Quick Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Drafts are saved automatically as you write</li>
                  <li>• Click the green checkmark to publish a draft</li>
                  <li>• Use drafts to experiment with ideas before publishing</li>
                </ul>
              </div>
            </div>
          </Card>
        )}
      </div>
      
      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteDraftId}
        onClose={() => setDeleteDraftId(null)}
        onConfirm={handleDeleteDraft}
        title="Delete Draft"
        message="Are you sure you want to delete this draft? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
        loading={isDeleting}
      />
      
      {/* Publish Confirmation */}
      <ConfirmDialog
        isOpen={!!publishDraftId}
        onClose={() => setPublishDraftId(null)}
        onConfirm={handlePublishDraft}
        title="Publish Draft"
        message="Are you ready to publish this draft? It will be visible to everyone once published."
        confirmText="Publish"
        variant="primary"
        loading={isPublishing}
      />
    </div>
  );
}
