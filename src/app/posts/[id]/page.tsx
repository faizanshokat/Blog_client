"use client";

import Link from "next/link";
import Image from "next/image";
import PublicLayout from "@/components/layout/PublicLayout";
import {
  Loader2,
  ArrowLeft,
  Eye,
  MessageSquare,
  Heart,
  Megaphone,
  Newspaper,
} from "lucide-react";
import {
  useGetPostByIdQuery,
  useGetAllPostsQuery,
} from "@/redux/api/posts/postsApi";
import { formatRelativeDate } from "@/utils/formatDate";
import { calculateReadingTime } from "@/utils/readingTime";
import { useParams } from "next/navigation";

interface PostUser {
  name?: string | null;
  username?: string | null;
  email?: string | null;
}

interface Category {
  id: string;
  name: string;
}

interface CommentItem {
  id?: string | number;
  author?: { name?: string | null; email?: string | null } | null;
  created_at?: string | null;
  content?: string | null;
}

interface PostItem {
  id: string;
  title: string;
  content?: string | null;
  created_at?: string | Date | null;
  featured_image?: string | null;
  views_count?: number | null;
  likes_count?: number | null;
  comments_count?: number | null;
  comments?: CommentItem[] | null;
  user?: PostUser | null;
  category?: Category | null;
}

// Updated UI config with better spacing
const UI = {
  sectionY: "py-6 sm:py-8",
  card: "bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm",
  pad: "p-6 sm:p-8",
  gap: "gap-8 xl:gap-12",
};

export default function PostPage() {
  // In client components, access the route param via useParams()
  const params = useParams<{ id: string }>();
  const rawId =
    (Array.isArray(params?.id) ? params?.id?.[0] : params?.id) ?? "";
  const id = String(rawId);

  const { data: post, isLoading } = useGetPostByIdQuery(id, { skip: !id });
  const { data: allPosts = [] } = useGetAllPostsQuery(undefined, {
    skip: false,
  });

  if (!id) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Invalid post URL
            </h1>
            <Link href="/" className="text-purple-600 hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </PublicLayout>
    );
  }

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
        </div>
      </PublicLayout>
    );
  }

  if (!post) {
    return (
      <PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Post not found
            </h1>
            <Link href="/" className="text-purple-600 hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </PublicLayout>
    );
  }

  const safePost = post as unknown as PostItem;
  const contentHtml =
    typeof safePost.content === "string" ? safePost.content : "";
  const readingTime = calculateReadingTime(contentHtml || "");

  const user = (safePost.user ?? undefined) as PostUser | undefined;
  const displayName = (
    user?.name?.trim?.() ||
    user?.username?.trim?.() ||
    user?.email?.trim?.() ||
    ""
  ).toString();

  // Related posts
  const related = (Array.isArray(allPosts) ? allPosts : [])
    .map((p) => p as PostItem)
    .filter((p) => p && p.id && p.id !== safePost.id)
    .filter((p) =>
      safePost?.category?.id ? p?.category?.id === safePost.category.id : true
    )
    .slice(0, 5);

  const relatedList: PostItem[] = (
    related.length
      ? related
      : Array.isArray(allPosts)
      ? (allPosts as PostItem[]).map((p) => p as PostItem)
      : []
  ).slice(0, 5);

  return (
    <PublicLayout>
      {/* Page background & centered container */}
      <div className="py-14 sm:py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/40 dark:to-gray-950">
        {/* Centered flex container */}
        <div className="flex items-center justify-center px-4 sm:px-6">
          <div className="w-full max-w-6xl">
            {/* Content grid: main + right sidebar */}
            <div className={`grid grid-cols-1 lg:grid-cols-12 ${UI.gap}`}>
              {/* MAIN CONTENT - Centered */}
              <article className="lg:col-span-8 xl:col-span-9 flex flex-col">
                <div
                  className={`${UI.card} ${UI.pad} mb-8 pb-[5px] pl-[5px] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-gray-900`}
                >
                  {/* Back link with proper margin */}
                  <Link
                    href="/posts"
                    className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium mb-8"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to posts
                  </Link>

                  {/* Header: Title first */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight mb-6">
                    {safePost.title}
                  </h1>

                  {/* Meta: author + time + reading */}
                  {(displayName || safePost.created_at) && (
                    <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      {displayName && (
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                            {(displayName[0] || "U").toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {displayName}
                          </span>
                        </div>
                      )}
                      {safePost.created_at && (
                        <span>
                          •{" "}
                          {formatRelativeDate(
                            typeof safePost.created_at === "string"
                              ? safePost.created_at
                              : safePost.created_at?.toISOString?.() ?? ""
                          )}
                        </span>
                      )}
                      <span>• {readingTime.text}</span>
                      {safePost.category && (
                        <Link
                          href={`/categories/${safePost.category.id}`}
                          className="ml-auto inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
                        >
                          {safePost.category.name}
                        </Link>
                      )}
                    </div>
                  )}

                  {/* Featured image */}
                  {safePost.featured_image &&
                    !String(safePost.featured_image).includes(
                      "example.com"
                    ) && (
                      <div className="relative h-72 sm:h-96 md:h-[28rem] rounded-2xl overflow-hidden shadow-2xl mb-8">
                        <Image
                          src={
                            String(safePost.featured_image).startsWith("http")
                              ? String(safePost.featured_image)
                              : `${
                                  process.env.NEXT_PUBLIC_API_URL ||
                                  "http://localhost:3003"
                                }` +
                                `${
                                  String(safePost.featured_image).startsWith(
                                    "/"
                                  )
                                    ? String(safePost.featured_image)
                                    : `/uploads/post-images/${safePost.featured_image}`
                                }`
                          }
                          alt={safePost.title}
                          fill
                          className="object-cover"
                          priority
                        />
                      </div>
                    )}

                  {/* Content with proper padding */}
                  <div
                    className={`prose prose-lg max-w-none text-gray-800 dark:prose-invert dark:text-gray-200 leading-relaxed ${UI.sectionY}`}
                    dangerouslySetInnerHTML={{ __html: contentHtml }}
                  />

                  {/* Stats row - centered with padding */}
                  <div className="flex flex-wrap items-center justify-center gap-8 pt-8 mt-8 border-t border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      <span className="font-medium">
                        {safePost.views_count ?? 0} views
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      <span className="font-medium">
                        {safePost.likes_count ?? 0} likes
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      <span className="font-medium">
                        {safePost.comments_count ?? 0} comments
                      </span>
                    </div>
                  </div>
                </div>

                {/* Comments Section - Centered with proper spacing */}
                <section
                  className={`${UI.card} ${UI.pad} mt-8 mb-8 pb-[5px] pl-[5px] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-gray-900`}
                >
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
                    Comments
                  </h2>
                  <CommentsList post={safePost} />
                </section>
              </article>

              {/* SIDEBAR */}
              <aside className="lg:col-span-4 xl:col-span-3">
                <div className="sticky top-24 space-y-6">
                  {/* Sponsored / Ad card */}
                  <div className={`${UI.card} ${UI.pad}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <Megaphone className="w-5 h-5 text-purple-600" />
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Sponsored
                      </h3>
                    </div>
                    <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                      <AdTile
                        title="Next.js Masterclass"
                        desc="Hands‑on projects. Start free today."
                        imageSrc="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=640&q=80&auto=format"
                        ctaHref="#"
                      />
                      <AdTile
                        title="Ultra‑fast Hosting"
                        desc="Deploy globally in minutes."
                        imageSrc="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=640&q=80&auto=format"
                        ctaHref="#"
                      />
                      <AdTile
                        title="UI Kits & Icons"
                        desc="Beautiful components for dashboards."
                        imageSrc="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=640&q=80&auto=format"
                        ctaHref="#"
                      />
                    </div>
                  </div>

                  {/* Related content */}
                  <div className={`${UI.card} ${UI.pad}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <Newspaper className="w-5 h-5 text-blue-600" />
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Related Posts
                      </h3>
                    </div>
                    <ul className="space-y-4">
                      {relatedList.map((p: PostItem) => (
                        <li key={p.id} className="group">
                          <Link
                            href={`/posts/${p.id}`}
                            className="flex items-center gap-3"
                          >
                            {p?.featured_image && (
                              <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 dark:border-gray-800">
                                <Image
                                  src={
                                    String(p.featured_image).startsWith("http")
                                      ? String(p.featured_image)
                                      : `${
                                          process.env.NEXT_PUBLIC_API_URL ||
                                          "http://localhost:3003"
                                        }` +
                                        `${
                                          String(p.featured_image).startsWith(
                                            "/"
                                          )
                                            ? String(p.featured_image)
                                            : `/uploads/post-images/${p.featured_image}`
                                        }`
                                  }
                                  alt={p.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2">
                                {p.title}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                {p?.created_at
                                  ? formatRelativeDate(
                                      typeof p.created_at === "string"
                                        ? p.created_at
                                        : p.created_at?.toISOString?.() ?? ""
                                    )
                                  : ""}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

// --- Components ---
function AdTile({
  title,
  desc,
  imageSrc,
  ctaHref,
}: {
  title: string;
  desc: string;
  imageSrc?: string;
  ctaHref?: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-md transition">
      {imageSrc && (
        <div className="relative h-28 sm:h-32 w-full">
          <Image src={imageSrc} alt={title} fill className="object-cover" />
        </div>
      )}
      <div className="p-4">
        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
          {title}
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{desc}</p>
        <Link
          href={ctaHref || "#"}
          className="mt-3 inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-600 text-white hover:bg-purple-700"
        >
          Learn more
        </Link>
      </div>
    </div>
  );
}

function CommentsList({ post }: { post: PostItem }) {
  const comments: CommentItem[] = Array.isArray(post?.comments)
    ? (post.comments as CommentItem[])
    : [];

  if (!comments.length) {
    // Show a clean empty state with a few placeholder items so the layout looks "proper"
    return (
      <div>
        <EmptyComments />
        <div className="mt-8 space-y-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-800" />
              <div className="flex-1">
                <div className="h-3 w-1/4 bg-gray-200 dark:bg-gray-800 rounded mb-3" />
                <div className="h-3 w-3/5 bg-gray-200 dark:bg-gray-800 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-800">
      {comments.map((c: CommentItem, idx: number) => (
        <li key={c.id ?? idx} className="py-5">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-xs font-bold">
              {(
                c?.author?.name?.[0] ||
                c?.author?.email?.[0] ||
                "U"
              ).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-sm mb-2">
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {c?.author?.name || c?.author?.email || "User"}
                </span>
                {c?.created_at && (
                  <span className="text-gray-500 dark:text-gray-400">
                    • {formatRelativeDate(c.created_at)}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
                {c?.content || ""}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function EmptyComments() {
  return (
    <div className="text-center py-10">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
        <MessageSquare className="w-8 h-8 text-gray-400" />
      </div>
      <p className="text-base font-medium text-gray-900 dark:text-white mb-1">
        No comments yet
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Be the first to start the discussion.
      </p>
    </div>
  );
}
