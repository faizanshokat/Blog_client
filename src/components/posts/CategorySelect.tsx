'use client';

import React from 'react';
import { useGetAllCategoriesQuery } from '@/redux/api/categories/categoriesApi';
import { Select } from '@/components/ui/Select';

interface CategorySelectProps {
  value: string;
  onChange: (categoryId: string) => void;
  label?: string;
  error?: string;
  required?: boolean;
}

export function CategorySelect({
  value,
  onChange,
  label,
  error,
  required = true,
}: CategorySelectProps) {
  const { data: categories = [], isLoading } = useGetAllCategoriesQuery();

  const options = [
    { value: '', label: 'Select a category' },
    ...categories.map((cat) => ({
      value: cat.id,
      label: cat.name,
    })),
  ];

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-14 rounded-xl" />
      </div>
    );
  }

  const selectedCategory = categories.find(cat => cat.id === value);

  return (
    <div className="w-full">
      <Select
        label={label}
        options={options}
        value={value}
        onChange={onChange}
        error={error}
        required={required}
      />
      {selectedCategory && (
        <div className="mt-3 p-3 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border border-orange-200 dark:border-orange-800 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-medium text-orange-800 dark:text-orange-200">
            Selected: <span className="font-bold">{selectedCategory.name}</span>
          </span>
        </div>
      )}
      {!value && !error && (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Choose a category for your post
        </p>
      )}
    </div>
  );
}
