import { baseApi } from "../baseApi";
import type { ApiEnvelope } from "../../types/auth/auth";
import type {
  Category,
  Follower,
  CreateCategoryDto,
  UpdateCategoryDto,
} from "../../types/categories/categoryTypes";
import { Post } from "@/redux/types/posts/postTypes";

export const categoriesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ---------- Categories CRUD ----------
    getAllCategories: builder.query<Category[], void>({
      query: () => ({ url: '/categories', method: 'GET' }),
      transformResponse: (res: unknown) => {
        // Handle different response structures
        if (Array.isArray(res)) return res as Category[];
        
        // If response is an object with numeric keys (convert to array)
        if (res && typeof res === 'object' && !Array.isArray(res)) {
          const keys = Object.keys(res);
          // Check if all keys are numeric
          if (keys.length > 0 && keys.every(key => !isNaN(Number(key)))) {
            return Object.values(res) as Category[];
          }
          // Check data property
          const resObj = res as Record<string, unknown>;
          if (resObj.data) {
            if (Array.isArray(resObj.data)) return resObj.data as Category[];
            // data might be object with numeric keys
            if (resObj.data && typeof resObj.data === 'object') {
              const dataKeys = Object.keys(resObj.data);
              if (dataKeys.every(key => !isNaN(Number(key)))) {
                return Object.values(resObj.data) as Category[];
              }
            }
          }
          if (resObj.results && Array.isArray(resObj.results)) return resObj.results as Category[];
          if (resObj.categories && Array.isArray(resObj.categories)) return resObj.categories as Category[];
        }
        return [];
      },
      providesTags: (result) =>
        result
          ? [
              { type: 'Category', id: 'LIST' },
              ...result.map(({ id }) => ({ type: 'Category' as const, id })),
            ]
          : [{ type: 'Category', id: 'LIST' }],
    }),

    getCategoryById: builder.query<Category, string>({
      query: (id) => ({ url: `/categories/${id}`, method: 'GET' }),
      transformResponse: (res: ApiEnvelope<Category> | Category) => {
        if (res && 'data' in res) return res.data ?? ({} as Category);
        return res as Category;
      },
      providesTags: (_result, _error, id) => [{ type: 'Category', id }],
    }),

    createCategory: builder.mutation<Category, CreateCategoryDto>({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      transformResponse: (res: ApiEnvelope<Category>) => 
        res.data ?? ({} as Category),
      invalidatesTags: [{ type: 'Category', id: 'LIST' }],
    }),

    updateCategory: builder.mutation<
      Category,
      { id: string; data: UpdateCategoryDto }
    >({
      query: ({ id, data }) => ({
        url: `/categories/${id}`,
        method: 'PATCH',
        body: data,
      }),
      transformResponse: (res: ApiEnvelope<Category>) => 
        res.data ?? ({} as Category),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Category', id },
        { type: 'Category', id: 'LIST' },
      ],
    }),

    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({ url: `/categories/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Category', id },
        { type: 'Category', id: 'LIST' },
      ],
    }),

    // ---------- Category Relations ----------
    getPostsByCategory: builder.query<Post[], string>({
      query: (categoryId) => ({ 
        url: `/categories/${categoryId}/posts`, 
        method: 'GET' 
      }),
      transformResponse: (res: ApiEnvelope<Post[]> | Post[]) => {
        if (Array.isArray(res)) return res;
        if (res && 'data' in res) return res.data ?? [];
        return [];
      },
      providesTags: (_result, _error, categoryId) => [
        { type: 'CategoryPosts', id: categoryId },
      ],
    }),

    getFollowersByCategory: builder.query<Follower[], string>({
      query: (categoryId) => ({ 
        url: `/categories/${categoryId}/followers`, 
        method: 'GET' 
      }),
      transformResponse: (res: ApiEnvelope<Follower[]>) => res.data ?? [],
      providesTags: (_result, _error, categoryId) => [
        { type: 'CategoryFollowers', id: categoryId },
      ],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAllCategoriesQuery,
  useGetCategoryByIdQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetPostsByCategoryQuery,
  useGetFollowersByCategoryQuery,
} = categoriesApi;
