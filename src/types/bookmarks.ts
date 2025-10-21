export interface BaseBookmark {
  id: string;
  title: string;
  created_at: string;
  user?: { name: string };
  views_count: number;
}

export interface PostBookmark extends BaseBookmark {
  type: 'post';
  content: string;
  likes_count: number;
}

export interface QuestionBookmark extends BaseBookmark {
  type: 'question';
  answers_count: number;
}

export type BookmarkItem = PostBookmark | QuestionBookmark;