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
  label = 'Category',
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
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <div className="animate-pulse bg-gray-200 h-10 rounded-lg" />
      </div>
    );
  }

  return (
    <Select
      label={label}
      options={options}
      value={value}
      onChange={onChange}
      error={error}
      required={required}
    />
  );
}
