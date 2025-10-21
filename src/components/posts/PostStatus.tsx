import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { PostStatus as PostStatusEnum } from '@/redux/types/posts/postTypes';

interface PostStatusProps {
  status: PostStatusEnum | string | undefined;
  size?: 'sm' | 'md';
}

export function PostStatus({ status, size = 'md' }: PostStatusProps) {
  const statusConfig = {
    [PostStatusEnum.DRAFT]: {
      variant: 'warning' as const,
      label: 'Draft',
    },
    [PostStatusEnum.PUBLISHED]: {
      variant: 'success' as const,
      label: 'Published',
    },
    [PostStatusEnum.ARCHIVED]: {
      variant: 'default' as const,
      label: 'Archived',
    },
  };

  // Default config for unknown/undefined status
  const defaultConfig = {
    variant: 'default' as const,
    label: 'Unknown',
  };

  // Get config or use default
  const config = status ? (statusConfig[status as PostStatusEnum] || defaultConfig) : defaultConfig;

  return (
    <Badge variant={config.variant} size={size}>
      {config.label}
    </Badge>
  );
}
