'use client';

import React from 'react';
import { useGetAllCategoriesQuery } from '@/redux/api/categories/categoriesApi';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { PostStatus } from '@/redux/types/posts/postTypes';

interface PostFiltersProps {
  categoryId?: string;
  status?: PostStatus | 'all';
  sortBy?: 'recent' | 'popular' | 'title';
  onCategoryChange?: (categoryId: string) => void;
  onStatusChange?: (status: PostStatus | 'all') => void;
  onSortChange?: (sortBy: 'recent' | 'popular' | 'title') => void;
  onClear?: () => void;
}

export function PostFilters({
  categoryId = '',
  status = 'all',
  sortBy = 'recent',
  onCategoryChange,
  onStatusChange,
  onSortChange,
  onClear,
}: PostFiltersProps) {
  const { data: categories = [] } = useGetAllCategoriesQuery();

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...categories.map((cat) => ({
      value: cat.id,
      label: cat.name,
    })),
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: PostStatus.DRAFT, label: 'Draft' },
    { value: PostStatus.PUBLISHED, label: 'Published' },
    { value: PostStatus.ARCHIVED, label: 'Archived' },
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'title', label: 'Title (A-Z)' },
  ];

  const hasActiveFilters = categoryId || status !== 'all' || sortBy !== 'recent';

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-900">Filters</h3>
        {hasActiveFilters && onClear && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Category Filter */}
        <Select
          label="Category"
          value={categoryId}
          onChange={(value) => onCategoryChange?.(value)}
          options={categoryOptions}
        />

        {/* Status Filter */}
        <Select
          label="Status"
          value={status}
          onChange={(value) => onStatusChange?.(value as PostStatus | 'all')}
          options={statusOptions}
        />

        {/* Sort By */}
        <Select
          label="Sort By"
          value={sortBy}
          onChange={(value) => onSortChange?.(value as 'recent' | 'popular' | 'title')}
          options={sortOptions}
        />
      </div>
    </div>
  );
}
