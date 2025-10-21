import { baseApi } from "../baseApi";
import type { ApiEnvelope } from "../../types/auth/auth";
import type { Comment } from "../../types/posts/postTypes";

interface CreateCommentDto {
  post_id: string;
  user_id: string;
  content: string;
}

interface UpdateCommentDto {
  content: string;
}

export const commentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ---------- Comments CRUD ----------
    createComment: builder.mutation<Comment, CreateCommentDto>({
      query: (body) => ({ url: '/comments', method: 'POST', body }),
      transformResponse: (res: ApiEnvelope<Comment>) => 
        res.data ?? ({} as Comment),
      invalidatesTags: (_result, _error, { post_id }) => [
        { type: 'PostComments', id: post_id },
        { type: 'Post', id: post_id },
      ],
    }),

    updateComment: builder.mutation<Comment, { id: string; data: UpdateCommentDto }>({
      query: ({ id, data }) => ({
        url: `/comments/${id}`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiEnvelope<Comment>) => 
        res.data ?? ({} as Comment),
      invalidatesTags: [{ type: 'PostComments', id: 'LIST' }],
    }),

    deleteComment: builder.mutation<void, string>({
      query: (id) => ({ url: `/comments/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'PostComments', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateCommentMutation,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} = commentsApi;
