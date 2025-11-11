import { baseApi } from "../baseApi";
import type { ApiEnvelope } from "../../types/auth/auth";
import type {
  Post,
  Comment,
  PostMedia,
  PostTag,
  Reaction,
  CreatePostDto,
  UpdatePostDto,
  PostFilters,
} from "../../types/posts/postTypes";

export const postsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ---------- Posts CRUD ----------
    getAllPosts: builder.query<Post[], PostFilters | void>({
      query: (filters) => {
        const params = new URLSearchParams();
        if (filters?.categoryId) params.append('categoryId', filters.categoryId);
        if (filters?.userId) params.append('userId', filters.userId);
        
        return {
          url: `/posts${params.toString() ? `?${params.toString()}` : ''}`,
          method: 'GET',
        };
      },
      transformResponse: (res: ApiEnvelope<Post[]> | Post[] | Record<string, Post> | { results?: Post[], posts?: Post[], data?: Post[] | Record<string, Post> }) => {
        // Handle different response structures
        let posts: Post[] = [];
        
        // If response is directly an array
        if (Array.isArray(res)) {
          posts = res;
        }
        // If response is an object with numeric keys (convert to array)
        else if (res && typeof res === 'object' && !Array.isArray(res)) {
          const keys = Object.keys(res);
          // Check if all keys are numeric (backend sent object instead of array)
          if (keys.length > 0 && keys.every(key => !isNaN(Number(key)))) {
            posts = Object.values(res);
          }
          // If response has data property (ApiEnvelope format)
          else if (res.data) {
            if (Array.isArray(res.data)) {
              posts = res.data;
            } else if (res.data && typeof res.data === 'object') {
              // data might also be object with numeric keys
              const dataKeys = Object.keys(res.data);
              if (dataKeys.every(key => !isNaN(Number(key)))) {
                posts = Object.values(res.data);
              }
            }
          }
          // If response has results property
          else if ('results' in res && res.results) {
            posts = Array.isArray(res.results) ? res.results : [];
          }
          // If response has posts property
          else if ('posts' in res && res.posts) {
            posts = Array.isArray(res.posts) ? res.posts : [];
          }
        }
        
        return posts;
      },
      providesTags: (result) =>
        result
          ? [
              { type: 'Post', id: 'LIST' },
              ...result.map(({ id }) => ({ type: 'Post' as const, id })),
            ]
          : [{ type: 'Post', id: 'LIST' }],
    }),

    getPostById: builder.query<Post, string>({
      query: (id) => ({ url: `/posts/${id}`, method: 'GET' }),
      transformResponse: (res: ApiEnvelope<Post> | Post) => {
        if (res && 'data' in res) {
          return res.data ?? ({} as Post);
        }
        return res as Post;
      },
      providesTags: (_result, _error, id) => [{ type: 'Post', id }],
    }),

    createPost: builder.mutation<Post, CreatePostDto | FormData>({
      query: (body) => {
        // If body is FormData, it already contains the file and data
        if (body instanceof FormData) {
          return {
            url: '/posts',
            method: 'POST',
            body,
          };
        }
        // Otherwise, send as JSON
        return {
          url: '/posts',
          method: 'POST',
          body,
        };
      },
      transformResponse: (res: ApiEnvelope<Post>) => res.data ?? ({} as Post),
      invalidatesTags: [{ type: 'Post', id: 'LIST' }, { type: 'UserPosts', id: 'LIST' }],
    }),

    updatePost: builder.mutation<Post, { id: string; data: UpdatePostDto | FormData }>({
      query: ({ id, data }) => {
        // If data is FormData, it already contains the file and data
        if (data instanceof FormData) {
          return {
            url: `/posts/${id}`,
            method: 'PATCH',
            body: data,
          };
        }
        // Otherwise, send as JSON
        return {
          url: `/posts/${id}`,
          method: 'PATCH',
          body: data,
        };
      },
      transformResponse: (res: ApiEnvelope<Post>) => res.data ?? ({} as Post),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Post', id },
        { type: 'Post', id: 'LIST' },
        { type: 'UserPosts', id: 'LIST' },
      ],
    }),

    deletePost: builder.mutation<void, string>({
      query: (id) => ({ url: `/posts/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Post', id },
        { type: 'Post', id: 'LIST' },
        { type: 'UserPosts', id: 'LIST' },
      ],
    }),

    // ---------- Post Relations ----------
    getPostComments: builder.query<Comment[], string>({
      query: (postId) => ({ url: `/comments?post_id=${postId}`, method: 'GET' }),
      transformResponse: (res: ApiEnvelope<Comment[]> | Comment[]) => {
        if (Array.isArray(res)) return res;
        return res.data ?? [];
      },
      providesTags: (_result, _error, postId) => [
        { type: 'PostComments', id: postId },
      ],
    }),

    getPostMedia: builder.query<PostMedia[], string>({
      query: (postId) => ({ url: `/posts/${postId}/media`, method: 'GET' }),
      transformResponse: (res: ApiEnvelope<PostMedia[]>) => res.data ?? [],
      providesTags: (_result, _error, postId) => [
        { type: 'PostMedia', id: postId },
      ],
    }),

    getPostTags: builder.query<PostTag[], string>({
      query: (postId) => ({ url: `/posts/${postId}/tags`, method: 'GET' }),
      transformResponse: (res: ApiEnvelope<PostTag[]>) => res.data ?? [],
      providesTags: (_result, _error, postId) => [
        { type: 'PostTags', id: postId },
      ],
    }),

    getPostReactions: builder.query<Reaction[], string>({
      query: (postId) => ({ url: `/posts/${postId}/reactions`, method: 'GET' }),
      transformResponse: (res: ApiEnvelope<Reaction[]>) => res.data ?? [],
      providesTags: (_result, _error, postId) => [
        { type: 'PostReactions', id: postId },
      ],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAllPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
  useGetPostCommentsQuery,
  useGetPostMediaQuery,
  useGetPostTagsQuery,
  useGetPostReactionsQuery,
} = postsApi;
