'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCreateQuestionMutation } from '@/redux/api/questions/questionsApi';
import { useGetAllCategoriesQuery } from '@/redux/api/categories/categoriesApi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import TextArea from '@/components/ui/TextArea';
import { useSlugify } from '@/hooks/useSlugify';
import { QuestionStatus } from '@/redux/types/questions/questionTypes';
import toast from 'react-hot-toast';

export default function CreateQuestionPage() {
  const router = useRouter();
  
  // State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [status, setStatus] = useState<QuestionStatus>(QuestionStatus.OPEN);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Auto-generate slug from title
  const slug = useSlugify(title);
  
  // Fetch categories
  const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategoriesQuery();
  
  // Mutations
  const [createQuestion] = useCreateQuestionMutation();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    if (!categoryId) {
      toast.error('Please select a category');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const newQuestion = await createQuestion({
        user_id: 'current-user-id', // This should come from auth state
        title: title.trim(),
        slug,
        content: content.trim(),
        category_id: categoryId,
        status,
      }).unwrap();
      
      toast.success('Question created successfully');
      router.push(`/questions/${newQuestion.id}`);
    } catch (error) {
      toast.error(`Failed to create question: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsSubmitting(false);
    }
  };
  
  const handleCancel = () => {
    router.back();
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link href="/questions" className="hover:text-blue-600">Questions</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900">Ask a Question</span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900">Ask a Question</h1>
          <p className="mt-2 text-sm text-gray-600">
            Get help from the community by asking a clear and detailed question
          </p>
        </div>
        
        {/* Tips Card */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Tips for a great question</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Make your title specific and clear</li>
                <li>• Provide enough context and details</li>
                <li>• Check if your question has been asked before</li>
                <li>• Choose the most relevant category</li>
              </ul>
            </div>
          </div>
        </Card>
        
        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Card className="mb-6">
            <div className="space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Question Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What is your question? Be specific."
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="mt-1 text-xs text-gray-500">
                  A clear, concise title helps others understand your question quickly
                </p>
              </div>
              
              {/* Slug Preview */}
              {slug && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">URL Slug:</p>
                  <p className="text-sm font-mono text-gray-900">{slug}</p>
                </div>
              )}
              
              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  id="category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  {categoriesLoading ? (
                    <option value="" disabled>Loading categories...</option>
                  ) : (
                    categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  Choose the category that best matches your question
                </p>
              </div>
              
              {/* Content */}
              <div>
                <TextArea
                  label="Question Details"
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Provide detailed information about your question. Include any relevant context, what you've tried, and what you're expecting..."
                  rows={12}
                  required
                  className="w-full"
                />
                <p className="mt-1 text-xs text-gray-500">
                  The more details you provide, the better answers you will get
                </p>
              </div>
              
              {/* Status */}
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as QuestionStatus)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value={QuestionStatus.OPEN}>Open</option>
                  <option value={QuestionStatus.CLOSED}>Closed</option>
                  <option value={QuestionStatus.ARCHIVED}>Archived</option>
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  Open questions can receive answers from the community
                </p>
              </div>
            </div>
          </Card>
          
          {/* Preview Card */}
          {(title || content) && (
            <Card className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
              <div className="border-t border-gray-200 pt-4">
                {title && (
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{title}</h4>
                )}
                {content && (
                  <div className="prose max-w-none text-gray-700">
                    <p className="whitespace-pre-wrap">{content}</p>
                  </div>
                )}
              </div>
            </Card>
          )}
          
          {/* Actions */}
          <div className="flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting || !title.trim() || !content.trim() || !categoryId}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Posting...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Post Question
                </>
              )}
            </Button>
          </div>
        </form>
        
        {/* Help Section */}
        <Card className="mt-8 bg-gray-50">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Need help with formatting?</h3>
          <div className="text-sm text-gray-600 space-y-2">
            <p>• Use line breaks to separate paragraphs</p>
            <p>• Be clear and concise in your explanation</p>
            <p>• Include relevant code snippets if applicable</p>
            <p>• Mention any error messages you receive</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
