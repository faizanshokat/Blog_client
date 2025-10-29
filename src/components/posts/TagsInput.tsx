'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useGetAllTagsQuery } from '@/redux/api/tags/tagsApi';
import { Badge } from '@/components/ui/Badge';

interface TagsInputProps {
  value: string[]; // Array of tag IDs
  onChange: (tagIds: string[]) => void;
  label?: string;
  error?: string;
  placeholder?: string;
}

export function TagsInput({
  value,
  onChange,
  label,
  error,
  placeholder = 'Search and select tags...',
}: TagsInputProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { data: allTags = [], isLoading } = useGetAllTagsQuery();

  // Filter tags based on search term
  const filteredTags = allTags.filter((tag) => {
    const matchesSearch = tag.name.toLowerCase().includes(searchTerm.toLowerCase());
    const notSelected = !value.includes(tag.id);
    return matchesSearch && notSelected;
  });

  // Get selected tag objects
  const selectedTags = allTags.filter((tag) => value.includes(tag.id));

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addTag = (tagId: string) => {
    onChange([...value, tagId]);
    setSearchTerm('');
    setIsOpen(false);
  };

  const removeTag = (tagId: string) => {
    onChange(value.filter((id) => id !== tagId));
  };

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-12 rounded-xl" />
      </div>
    );
  }

  const tagColors = [
    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
    'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
  ];

  return (
    <div className="w-full relative" ref={containerRef}>
      <div className={`border-2 rounded-xl p-4 bg-white dark:bg-gray-800 transition-all ${error ? 'border-red-500 dark:border-red-400' : isOpen ? 'border-pink-400 dark:border-pink-500 shadow-lg' : 'border-gray-300 dark:border-gray-600'}`}>
        {/* Selected Tags */}
        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedTags.map((tag, index) => (
              <span
                key={tag.id}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-sm ${tagColors[index % tagColors.length]} shadow-sm`}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                {tag.name}
                <button
                  type="button"
                  onClick={() => removeTag(tag.id)}
                  className="ml-1 hover:bg-red-200 dark:hover:bg-red-800 rounded-full p-0.5 transition-colors"
                  aria-label={`Remove ${tag.name}`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Search Input */}
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 dark:focus:ring-pink-400 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        {/* Dropdown */}
        {isOpen && filteredTags.length > 0 && (
          <div className="absolute z-50 mt-2 w-full bg-white dark:bg-gray-800 border-2 border-pink-300 dark:border-pink-600 rounded-xl shadow-2xl max-h-64 overflow-auto">
            <div className="p-2">
              {filteredTags.map((tag, index) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => addTag(tag.id)}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 dark:hover:from-pink-900/20 dark:hover:to-purple-900/20 flex items-center justify-between group transition-all"
                >
                  <span className="flex items-center gap-2 text-gray-900 dark:text-white font-medium">
                    <span className={`w-2 h-2 rounded-full ${tagColors[index % tagColors.length].split(' ')[0].replace('bg-', 'bg-')}`}></span>
                    {tag.name}
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full group-hover:bg-pink-100 dark:group-hover:bg-pink-900/30">
                    {tag.posts_count} posts
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* No results message */}
        {isOpen && searchTerm && filteredTags.length === 0 && (
          <div className="absolute z-50 mt-2 w-full bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl shadow-xl p-6 text-center">
            <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              No tags found matching &ldquo;{searchTerm}&rdquo;
            </p>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
      
      {selectedTags.length === 0 && !error && (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Add tags to help readers find your post
        </p>
      )}
    </div>
  );
}
