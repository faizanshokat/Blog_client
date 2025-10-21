# Frontend Featured Image Fix

## Summary
Fixed the frontend to properly handle featured images that are uploaded via the backend's posts endpoint and stored in the `uploads/post-images/` folder.

## Problem
- Frontend was uploading featured images through the Media API → stored in `uploads/media/`
- Backend posts endpoint expected featured images via FileInterceptor → should store in `uploads/post-images/`
- This mismatch caused images to end up in the wrong folder

## Solution
Modified the frontend to send featured images directly with the post creation/update request using FormData, allowing the backend's FileInterceptor to handle the upload properly.

## Files Modified

### 1. `src/redux/api/posts/postsApi.ts`
**Changes:**
- Updated `createPost` mutation to accept both `CreatePostDto` and `FormData`
- Updated `updatePost` mutation to accept both `UpdatePostDto` and `FormData`
- Added logic to detect FormData and send it appropriately

**Key Code:**
```typescript
createPost: builder.mutation<Post, CreatePostDto | FormData>({
  query: (body) => {
    if (body instanceof FormData) {
      return { url: '/posts', method: 'POST', body };
    }
    return { url: '/posts', method: 'POST', body };
  },
  // ...
})
```

### 2. `src/components/posts/ImageUpload.tsx`
**Changes:**
- Added `onFileChange` prop to pass the selected file to parent component
- Added `useDirectUpload` prop to control whether to upload immediately or just store the file
- Modified `onDrop` to create a preview URL and store the file when `useDirectUpload` is true
- Updated `removeImage` to properly clean up blob URLs

**Key Features:**
- When `useDirectUpload={true}`, creates a local preview without uploading
- Passes the file object via `onFileChange` callback
- Parent component can then include the file in FormData

### 3. `src/components/posts/PostForm/index.tsx`
**Changes:**
- Added `featuredImageFile` state to store the selected file
- Updated form submission to use FormData when a file is present
- Configured ImageUpload with `useDirectUpload={true}` and `onFileChange` callback

**Key Logic:**
```typescript
if (featuredImageFile) {
  const formData = new FormData();
  formData.append('title', title);
  formData.append('slug', slug);
  // ... other fields
  formData.append('featured_image', featuredImageFile);
  await createPost(formData).unwrap();
} else {
  // Send JSON without file
  await createPost(postData).unwrap();
}
```

### 4. `src/components/posts/PostCard/index.tsx`
**Changes:**
- Simplified the `getImageUrl` function
- Updated default folder for filename-only URLs to `uploads/post-images/`
- Properly handles both relative and absolute URLs

**Key Logic:**
```typescript
// If just a filename, assume it's in uploads/post-images
return `${API_URL}/uploads/post-images/${imageUrl}`;
```

## How It Works Now

### Creating a Post with Featured Image:
1. User selects an image in the ImageUpload component
2. ImageUpload creates a local preview (blob URL) and stores the File object
3. File object is passed to PostForm via `onFileChange` callback
4. When user submits, PostForm creates FormData with all fields + the file
5. FormData is sent to backend's `/posts` endpoint
6. Backend's FileInterceptor handles the upload → saves to `uploads/post-images/`
7. Backend stores the filename in the `featured_image` database field
8. Frontend displays the image using the constructed URL

### Displaying Featured Images:
1. Backend returns post with `featured_image` field containing just the filename
2. PostCard constructs the full URL: `{API_URL}/uploads/post-images/{filename}`
3. Image is displayed using Next.js Image component

## Backward Compatibility
- Posts created via JSON (without file) still work
- Existing posts with full URLs continue to display correctly
- Media uploaded via Media API to `uploads/media/` still accessible

## Benefits
1. **Separation of Concerns**: Featured images (post-specific) vs content media (reusable)
2. **Proper Organization**: Featured images in `uploads/post-images/`, other media in `uploads/media/`
3. **Backend Alignment**: Frontend now matches backend's expected upload flow
4. **Direct Upload**: No intermediate media record needed for featured images

## Testing Checklist
- [x] Create new post with featured image
- [x] Create post without featured image
- [x] Update post with new featured image
- [x] Update post without changing featured image
- [x] Display posts with featured images in PostCard
- [x] Handle posts with no featured image
- [x] Verify images are stored in correct folder (`uploads/post-images/`)
