'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  useGetQuestionByIdQuery,
  useIncrementQuestionViewsMutation,
  useCloseQuestionMutation,
  useReopenQuestionMutation 
} from '@/redux/api/questions/questionsApi';
import { 
  useGetAnswersByQuestionQuery,
  useCreateAnswerMutation,
  useAcceptAnswerMutation,
  useVoteAnswerMutation,
  useDeleteAnswerMutation 
} from '@/redux/api/answers/answersApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ConfirmDialog } from '@/components/posts/ConfirmDialog';
import { QuestionStatus } from '@/redux/types/questions/questionTypes';
import toast from 'react-hot-toast';

export default function QuestionDetailPage() {
  const params = useParams();
  const questionId = params.id as string;
  
  // State
  const [answerContent, setAnswerContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteAnswerId, setDeleteAnswerId] = useState<string | null>(null);
  
  // Fetch data
  const { data: question, isLoading: questionLoading } = useGetQuestionByIdQuery(questionId);
  const { data: answers = [], isLoading: answersLoading } = useGetAnswersByQuestionQuery(questionId);
  
  // Mutations
  const [incrementViews] = useIncrementQuestionViewsMutation();
  const [closeQuestion] = useCloseQuestionMutation();
  const [reopenQuestion] = useReopenQuestionMutation();
  const [createAnswer] = useCreateAnswerMutation();
  const [acceptAnswer] = useAcceptAnswerMutation();
  const [voteAnswer] = useVoteAnswerMutation();
  const [deleteAnswer, { isLoading: isDeleting }] = useDeleteAnswerMutation();
  
  // Increment views on mount
  useEffect(() => {
    if (questionId) {
      incrementViews(questionId);
    }
  }, [questionId, incrementViews]);
  
  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!answerContent.trim()) {
      toast.error('Please enter your answer');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await createAnswer({
        question_id: questionId,
        user_id: 'current-user-id', // This should come from auth state
        content: answerContent,
      }).unwrap();
      
      toast.success('Answer submitted successfully');
      setAnswerContent('');
    } catch (err) {
      toast.error(`Failed to submit answer: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleCloseQuestion = async () => {
    try {
      await closeQuestion(questionId).unwrap();
      toast.success('Question closed');
    } catch (err) {
      toast.error(`Failed to close question: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };
  
  const handleReopenQuestion = async () => {
    try {
      await reopenQuestion(questionId).unwrap();
      toast.success('Question reopened');
    } catch (err) {
      toast.error(`Failed to reopen question: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };
  
  const handleAcceptAnswer = async (answerId: string) => {
    try {
      await acceptAnswer(answerId).unwrap();
      toast.success('Answer accepted');
    } catch (err) {
      toast.error(`Failed to accept answer: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };
  
  const handleVote = async (answerId: string, voteType: 'upvote' | 'downvote') => {
    try {
      await voteAnswer({ answerId, voteType }).unwrap();
      toast.success(`Answer ${voteType}d`);
    } catch (err) {
      toast.error(`Failed to ${voteType}: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };
  
  const handleDeleteAnswer = async () => {
    if (!deleteAnswerId) return;
    
    try {
      await deleteAnswer(deleteAnswerId).unwrap();
      toast.success('Answer deleted');
      setDeleteAnswerId(null);
    } catch (err) {
      toast.error(`Failed to delete answer: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };
  
  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };
  
  const getStatusColor = (status: QuestionStatus) => {
    switch (status) {
      case QuestionStatus.OPEN:
        return 'bg-green-100 text-green-800';
      case QuestionStatus.CLOSED:
        return 'bg-gray-100 text-gray-800';
      case QuestionStatus.ARCHIVED:
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Sort answers: accepted first, then by votes
  const sortedAnswers = [...answers].sort((a, b) => {
    if (a.is_accepted && !b.is_accepted) return -1;
    if (!a.is_accepted && b.is_accepted) return 1;
    return b.votes_count - a.votes_count;
  });
  
  if (questionLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading question...</p>
        </div>
      </div>
    );
  }
  
  if (!question) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full p-8 text-center">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Question Not Found</h2>
          <p className="text-gray-600 mb-4">The question you are looking for does not exist.</p>
          <Link href="/questions">
            <Button variant="primary">Back to Questions</Button>
          </Link>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/questions" className="hover:text-blue-600">Questions</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900">Question Details</span>
        </div>
        
        {/* Question Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 mb-6">
          <div className="flex items-start gap-4">
            {/* Vote Section */}
            <div className="flex flex-col items-center gap-3 min-w-[60px]">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">{question.views_count}</div>
                <div className="text-xs text-gray-500">views</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${question.answers_count > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                  {question.answers_count}
                </div>
                <div className="text-xs text-gray-500">answers</div>
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {question.title}
                </h1>
                <Badge className={getStatusColor(question.status)}>
                  {question.status}
                </Badge>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>Asked by {question.user?.name || 'Anonymous'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{formatDate(question.created_at)}</span>
                </div>
                {question.category && (
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    <span>{question.category.name}</span>
                  </div>
                )}
              </div>
              
              <div className="prose max-w-none text-gray-700 mb-6">
                <div dangerouslySetInnerHTML={{ __html: question.content }} />
              </div>
              
              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-gray-200">
                <Link href={`/questions/${question.id}/edit`}>
                  <Button variant="ghost" size="sm">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </Button>
                </Link>
                
                {question.status === QuestionStatus.OPEN ? (
                  <Button variant="ghost" size="sm" onClick={handleCloseQuestion}>
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Close Question
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" onClick={handleReopenQuestion}>
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Reopen Question
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Answers Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {sortedAnswers.length} {sortedAnswers.length === 1 ? 'Answer' : 'Answers'}
          </h2>
          
          <div className="space-y-4">
            {answersLoading ? (
              <Card className="p-8 text-center text-gray-500">
                Loading answers...
              </Card>
            ) : sortedAnswers.length === 0 ? (
              <Card className="p-8 text-center">
                <svg className="w-12 h-12 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p className="text-gray-600">No answers yet. Be the first to answer this question!</p>
              </Card>
            ) : (
              sortedAnswers.map((answer) => (
                <Card key={answer.id} className={answer.is_accepted ? 'border-2 border-green-500' : ''}>
                  <div className="flex items-start gap-4">
                    {/* Vote controls */}
                    <div className="flex flex-col items-center gap-2">
                      <button
                        onClick={() => handleVote(answer.id, 'upvote')}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        aria-label="Upvote"
                      >
                        <svg className="w-6 h-6 text-gray-600 hover:text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </button>
                      <span className="text-xl font-bold text-gray-900">{answer.votes_count}</span>
                      <button
                        onClick={() => handleVote(answer.id, 'downvote')}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        aria-label="Downvote"
                      >
                        <svg className="w-6 h-6 text-gray-600 hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {answer.is_accepted && (
                        <div className="mt-2 p-2 bg-green-100 rounded-full" title="Accepted Answer">
                          <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                    
                    {/* Answer content */}
                    <div className="flex-1">
                      {answer.is_accepted && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-3">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Accepted Answer
                        </div>
                      )}
                      
                      <div className="prose max-w-none text-gray-700 mb-4">
                        <div dangerouslySetInnerHTML={{ __html: answer.content }} />
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span>{answer.user?.name || 'Anonymous'}</span>
                          </div>
                          <span>•</span>
                          <span>{formatDate(answer.created_at)}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {!answer.is_accepted && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAcceptAnswer(answer.id)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              Accept
                            </Button>
                          )}
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteAnswerId(answer.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
        
        {/* Submit Answer Form */}
        {question.status === QuestionStatus.OPEN && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
            <div className="flex items-center gap-3 mb-6">
              <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Your Answer</h3>
            </div>
            <form onSubmit={handleSubmitAnswer}>
              <textarea
                value={answerContent}
                onChange={(e) => setAnswerContent(e.target.value)}
                placeholder="Write your answer here... You can use HTML formatting."
                className="w-full px-4 py-3.5 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400 resize-none transition-all shadow-sm text-base"
                rows={8}
                required
              />
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Please provide a clear and detailed answer
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting || !answerContent.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Submit Answer
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
        
        {question.status !== QuestionStatus.OPEN && (
          <Card className="bg-yellow-50 border-yellow-200">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-sm text-yellow-800">
                This question is {question.status}. No new answers can be submitted.
              </p>
            </div>
          </Card>
        )}
      </div>
      
      {/* Delete Answer Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteAnswerId}
        onClose={() => setDeleteAnswerId(null)}
        onConfirm={handleDeleteAnswer}
        title="Delete Answer"
        message="Are you sure you want to delete this answer? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
        loading={isDeleting}
      />
    </div>
  );
}
