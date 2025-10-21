"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import TextArea from "@/components/ui/TextArea";

interface CommentFormProps {
  onSubmit: (content: string) => Promise<void>;
  onCancel?: () => void;
  initialValue?: string;
  placeholder?: string;
  submitLabel?: string;
  loading?: boolean;
}

export function CommentForm({
  onSubmit,
  onCancel,
  initialValue = "",
  placeholder = "Write a comment...",
  submitLabel = "Post Comment",
  loading = false,
}: CommentFormProps) {
  const [content, setContent] = useState(initialValue);
  const [error, setError] = useState<string>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      setError("Comment cannot be empty");
      return;
    }

    if (content.length < 2) {
      setError("Comment must be at least 2 characters");
      return;
    }

    setError(undefined);

    try {
      await onSubmit(content);
      setContent("");
    } catch (_) {
      setError("Failed to post comment");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <TextArea
        label="Comment"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={placeholder}
        error={error}
        rows={3}
        disabled={loading}
      />

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          size="sm"
          loading={loading}
          disabled={!content.trim()}
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
