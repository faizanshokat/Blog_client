import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./api/baseApi";
import { listenerMiddleware } from "./middleware/listener";
import authReducer from "./slices/auth/auth.slice";
import userReducer from "./slices/users/userSlice";
import postsReducer from "./slices/posts/postsSlice";
import commentRepliesReducer from "./slices/commentReplies/commentRepliesSlice";
import bookmarksReducer from "./slices/bookmarks/bookmarksSlice";
import reactionsReducer from "./slices/reactions/reactionsSlice";
import tagsReducer from "./slices/tags/tagsSlice";
import categoriesReducer from "./slices/categories/categoriesSlice";
import mediaReducer from "./slices/media/mediaSlice";
import draftsReducer from "./slices/drafts/draftsSlice";
import notificationsReducer from "./slices/notifications/notificationsSlice";
import questionsReducer from "./slices/questions/questionsSlice";
import answersReducer from "./slices/answers/answersSlice";
import authorFollowersReducer from "./slices/authorFollowers/authorFollowersSlice";
import viewsReducer from "./slices/views/viewsSlice";

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authReducer,
    user: userReducer,
    posts: postsReducer,
    commentReplies: commentRepliesReducer,
    bookmarks: bookmarksReducer,
    reactions: reactionsReducer,
    tags: tagsReducer,
    categories: categoriesReducer,
    media: mediaReducer,
    drafts: draftsReducer,
    notifications: notificationsReducer,
    questions: questionsReducer,
    answers: answersReducer,
    authorFollowers: authorFollowersReducer,
    views: viewsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    })
      .concat(baseApi.middleware)
      .concat(listenerMiddleware.middleware),
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
