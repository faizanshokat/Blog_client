'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { useUploadMediaMutation } from '@/redux/api/media/mediaApi';
import toast from 'react-hot-toast';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onFileChange?: (file: File | null) => void;
  onUpload?: (file: File) => Promise<string>;
  label?: string;
  error?: string;
  useDirectUpload?: boolean; // If true, doesn't upload immediately, just stores the file
}

export function ImageUpload({
  value,
  onChange,
  onFileChange,
  onUpload,
  label = 'Featured Image',
  error,
  useDirectUpload = false,
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string>();
  const [uploadMedia] = useUploadMediaMutation();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File size must be less than 5MB');
      toast.error('File size must be less than 5MB');
      return;
    }

    setUploadError(undefined);

    // If useDirectUpload is true, just create a preview URL and store the file
    if (useDirectUpload) {
      const previewUrl = URL.createObjectURL(file);
      onChange(previewUrl);
      onFileChange?.(file);
      return;
    }

    setIsUploading(true);

    try {
      if (onUpload) {
        // Use custom upload handler
        const url = await onUpload(file);
        onChange(url);
        onFileChange?.(null);
      } else {
        // Upload to backend (media API)
        const formData = new FormData();
        formData.append('file', file);
        
        const result = await uploadMedia(formData).unwrap();
        
        // Result is a Media object with file_url and file_path
        const fileUrl = result.file_url || result.file_path;
        
        // Check if file URL exists
        if (!fileUrl) {
          throw new Error('No file URL returned from server');
        }
        
        // Prepend API URL if needed (file_path is relative, file_url might be absolute)
        const fullUrl = fileUrl.startsWith('http') || fileUrl.startsWith('https')
          ? fileUrl 
          : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003'}${fileUrl}`;
        
        onChange(fullUrl);
        onFileChange?.(null);
        toast.success('Image uploaded successfully!');
      }
    } catch (err) {
      const errorMessage = 'Failed to upload image';
      setUploadError(errorMessage);
      toast.error(errorMessage);
      console.error('Upload error:', err);
    } finally {
      setIsUploading(false);
    }
  }, [onChange, onFileChange, onUpload, uploadMedia, useDirectUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
    },
    maxFiles: 1,
    disabled: isUploading,
  });

  const removeImage = () => {
    // Revoke object URL if it exists
    if (value && value.startsWith('blob:')) {
      URL.revokeObjectURL(value);
    }
    onChange('');
    onFileChange?.(null);
    setUploadError(undefined);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      {!value ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <input {...getInputProps()} />
          
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          
          <div className="mt-4">
            {isUploading ? (
              <p className="text-sm text-gray-600">Uploading...</p>
            ) : isDragActive ? (
              <p className="text-sm text-blue-600">Drop the image here</p>
            ) : (
              <>
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-blue-600 hover:text-blue-500">
                    Click to upload
                  </span>{' '}
                  or drag and drop
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PNG, JPG, GIF up to 5MB
                </p>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="relative h-64 w-full">
          <Image
            src={value}
            alt="Preview"
            fill
            className="object-cover rounded-lg"
          />
          <button
            type="button"
            onClick={removeImage}
            className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
            title="Remove image"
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
          </button>
        </div>
      )}

      {(error || uploadError) && (
        <p className="mt-2 text-sm text-red-600">{error || uploadError}</p>
      )}
    </div>
  );
}
