"use client";

import { useState } from "react";
import Link from "next/link";
import {
  useGetAllQuestionsQuery,
  useDeleteQuestionMutation,
} from "@/redux/api/questions/questionsApi";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ConfirmDialog } from "@/components/posts/ConfirmDialog";
import { QuestionStatus } from "@/redux/types/questions/questionTypes";
import toast from "react-hot-toast";

export default function QuestionsPage() {
  

  // Filters state
  const [status, setStatus] = useState<QuestionStatus | "all">("all");
  const [sortBy, setSortBy] = useState<"recent" | "views" | "answers">(
    "recent"
  );
  const [filterAnswered, setFilterAnswered] = useState<
    "all" | "answered" | "unanswered"
  >("all");

  // Delete confirmation
  const [deleteQuestionId, setDeleteQuestionId] = useState<string | null>(null);

  // Fetch questions
  const { data: allQuestions = [], isLoading } = useGetAllQuestionsQuery();
  const [deleteQuestion, { isLoading: isDeleting }] =
    useDeleteQuestionMutation();

  // Filter questions
  const filteredQuestions = allQuestions
    .filter((question) => {
      if (status !== "all" && question.status !== status) return false;
      if (filterAnswered === "answered" && question.answers_count === 0)
        return false;
      if (filterAnswered === "unanswered" && question.answers_count > 0)
        return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        case "views":
          return b.views_count - a.views_count;
        case "answers":
          return b.answers_count - a.answers_count;
        default:
          return 0;
      }
    });

  const handleDeleteClick = (questionId: string) => {
    setDeleteQuestionId(questionId);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteQuestionId) return;

    try {
      await deleteQuestion(deleteQuestionId).unwrap();
      toast.success("Question deleted successfully");
      setDeleteQuestionId(null);
    } catch (err) {
      toast.error(
        `Failed to delete question: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    }
  };

  const handleClearFilters = () => {
    setStatus("all");
    setSortBy("recent");
    setFilterAnswered("all");
  };

  const getStatusColor = (questionStatus: QuestionStatus) => {
    switch (questionStatus) {
      case QuestionStatus.OPEN:
        return "bg-green-100 text-green-800";
      case QuestionStatus.CLOSED:
        return "bg-gray-100 text-gray-800";
      case QuestionStatus.ARCHIVED:
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
    return `${Math.floor(diffInDays / 365)} years ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Questions</h1>
              <p className="mt-1 text-base text-gray-600 dark:text-gray-400">
                Browse and manage community questions
              </p>
            </div>
          </div>
          <Link href="/questions/create" className="mt-4 sm:mt-0">
            <Button variant="primary">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Ask Question
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Status Filter */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <label className="text-sm font-semibold text-gray-900 dark:text-white">
                  Status
                </label>
              </div>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as QuestionStatus | "all")
                }
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 focus:border-green-500 dark:focus:border-green-400 transition-all shadow-sm"
              >
                <option value="all">All Status</option>
                <option value={QuestionStatus.OPEN}>Open</option>
                <option value={QuestionStatus.CLOSED}>Closed</option>
                <option value={QuestionStatus.ARCHIVED}>Archived</option>
              </select>
            </div>

            {/* Answered Filter */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <label className="text-sm font-semibold text-gray-900 dark:text-white">
                  Answers
                </label>
              </div>
              <select
                value={filterAnswered}
                onChange={(e) =>
                  setFilterAnswered(
                    e.target.value as "all" | "answered" | "unanswered"
                  )
                }
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400 transition-all shadow-sm"
              >
                <option value="all">All Questions</option>
                <option value="answered">Answered</option>
                <option value="unanswered">Unanswered</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                </svg>
                <label className="text-sm font-semibold text-gray-900 dark:text-white">
                  Sort By
                </label>
              </div>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "recent" | "views" | "answers")
                }
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-purple-500 dark:focus:border-purple-400 transition-all shadow-sm"
              >
                <option value="recent">Most Recent</option>
                <option value="views">Most Viewed</option>
                <option value="answers">Most Answered</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <button
                onClick={handleClearFilters}
                className="w-full px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        {!isLoading && (
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-xl flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-semibold text-blue-900 dark:text-blue-200">
              Showing {filteredQuestions.length}{" "}
              {filteredQuestions.length === 1 ? "question" : "questions"}
            </span>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {isLoading ? (
            <Card className="p-8 text-center text-gray-500">
              Loading questions...
            </Card>
          ) : filteredQuestions.length === 0 ? (
            <Card className="p-8 text-center">
              <svg
                className="w-16 h-16 mx-auto text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No questions found
              </h3>
              <p className="text-gray-500 mb-4">
                Try adjusting your filters or be the first to ask a question!
              </p>
              <Link href="/questions/create">
                <Button variant="primary">Ask a Question</Button>
              </Link>
            </Card>
          ) : (
            filteredQuestions.map((question) => (
              <Card
                key={question.id}
                className="hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  {/* Stats */}
                  <div className="hidden sm:flex flex-col items-center gap-2 min-w-[100px]">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {question.views_count}
                      </div>
                      <div className="text-xs text-gray-500">views</div>
                    </div>
                    <div
                      className={`text-center px-3 py-1 rounded ${
                        question.answers_count > 0
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <div className="text-lg font-semibold">
                        {question.answers_count}
                      </div>
                      <div className="text-xs">answers</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <Link
                        href={`/questions/${question.id}`}
                        className="flex-1"
                      >
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2">
                          {question.title}
                        </h3>
                      </Link>
                      <Badge className={getStatusColor(question.status)}>
                        {question.status}
                      </Badge>
                    </div>

                    <div className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {question.content
                        .replace(/<[^>]*>/g, "")
                        .substring(0, 200)}
                      ...
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        <span>{question.user?.name || "Anonymous"}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>{formatDate(question.created_at)}</span>
                      </div>

                      {question.category && (
                        <div className="flex items-center gap-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                            />
                          </svg>
                          <span>{question.category.name}</span>
                        </div>
                      )}

                      {/* Mobile stats */}
                      <div className="sm:hidden flex items-center gap-4">
                        <span>{question.views_count} views</span>
                        <span
                          className={
                            question.answers_count > 0
                              ? "text-green-600 font-medium"
                              : ""
                          }
                        >
                          {question.answers_count} answers
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                      <Link href={`/questions/${question.id}`}>
                        <Button variant="ghost" size="sm">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                          View
                        </Button>
                      </Link>

                      <Link href={`/questions/${question.id}/edit`}>
                        <Button variant="ghost" size="sm">
                          <svg
                            className="w-4 h-4 mr-1"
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
                          Edit
                        </Button>
                      </Link>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteClick(question.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteQuestionId}
        onClose={() => setDeleteQuestionId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Question"
        message="Are you sure you want to delete this question? This action cannot be undone and will also delete all associated answers."
        confirmText="Delete"
        variant="danger"
        loading={isDeleting}
      />
    </div>
  );
}
