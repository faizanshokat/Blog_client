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
      {!value ? (
        <div
          {...getRootProps()}
          className={`border-3 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
            isDragActive
              ? 'border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 scale-105 shadow-xl'
              : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-gray-50 dark:hover:bg-gray-800/50'
          } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''} bg-white dark:bg-gray-800`}
        >
          <input {...getInputProps()} />
          
          <div className="flex flex-col items-center">
            <div className={`p-4 rounded-full mb-4 ${
              isDragActive 
                ? 'bg-indigo-100 dark:bg-indigo-900/50' 
                : 'bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30'
            }`}>
              <svg
                className={`h-12 w-12 ${
                  isDragActive 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-indigo-500 dark:text-indigo-400'
                }`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            
            <div className="mt-2">
              {isUploading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="text-base font-medium text-indigo-600 dark:text-indigo-400">Uploading image...</p>
                </div>
              ) : isDragActive ? (
                <p className="text-base font-semibold text-indigo-600 dark:text-indigo-400">Drop the image here!</p>
              ) : (
                <>
                  <p className="text-base text-gray-700 dark:text-gray-300 mb-2">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
                      Click to upload
                    </span>{' '}
                    or drag and drop
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <span>PNG, JPG, GIF up to 5MB</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="relative h-80 w-full rounded-2xl overflow-hidden border-2 border-indigo-200 dark:border-indigo-800 shadow-lg">
            <Image
              src={value}
              alt="Preview"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
          </div>
          <button
            type="button"
            onClick={removeImage}
            className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-110"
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
          <div className="mt-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-green-800 dark:text-green-200">Image uploaded successfully!</span>
          </div>
        </div>
      )}

      {(error || uploadError) && (
        <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-sm font-medium text-red-800 dark:text-red-200">{error || uploadError}</p>
        </div>
      )}
    </div>
  );
}
