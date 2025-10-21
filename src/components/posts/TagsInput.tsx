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
  label = 'Tags',
  error,
  placeholder = 'Search tags...',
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
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}
        <div className="animate-pulse bg-gray-200 h-10 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="w-full" ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <div className={`border rounded-lg p-2 ${error ? 'border-red-500' : 'border-gray-300'}`}>
        {/* Selected Tags */}
        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {selectedTags.map((tag) => (
              <Badge key={tag.id} variant="info" className="flex items-center gap-1">
                {tag.name}
                <button
                  type="button"
                  onClick={() => removeTag(tag.id)}
                  className="ml-1 hover:text-red-600"
                  aria-label={`Remove ${tag.name}`}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Search Input */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full px-2 py-1 focus:outline-none"
        />

        {/* Dropdown */}
        {isOpen && filteredTags.length > 0 && (
          <div className="absolute z-10 mt-1 w-full max-w-md bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
            {filteredTags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => addTag(tag.id)}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center justify-between"
              >
                <span>{tag.name}</span>
                <span className="text-xs text-gray-500">{tag.posts_count} posts</span>
              </button>
            ))}
          </div>
        )}

        {/* No results message */}
        {isOpen && searchTerm && filteredTags.length === 0 && (
          <div className="absolute z-10 mt-1 w-full max-w-md bg-white border border-gray-300 rounded-lg shadow-lg p-4 text-center text-gray-500">
            No tags found matching &ldquo;{searchTerm}&rdquo;
          </div>
        )}
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      
      {selectedTags.length === 0 && (
        <p className="mt-1 text-sm text-gray-500">
          Add tags to help readers find your post
        </p>
      )}
    </div>
  );
}
