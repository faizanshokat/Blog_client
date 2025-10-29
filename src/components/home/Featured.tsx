"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const posts = [
  { id: 1, title: "Getting Started with Modern Web Development", category: "Development", time: "5 min read" },
  { id: 2, title: "The Future of AI and Machine Learning", category: "Technology", time: "8 min read" },
  { id: 3, title: "Building Scalable Applications", category: "Engineering", time: "6 min read" },
  { id: 4, title: "Design Systems That Scale", category: "Design", time: "7 min read" },
  { id: 5, title: "Understanding Cloud Architecture", category: "DevOps", time: "10 min read" },
  { id: 6, title: "Best Practices for Code Review", category: "Development", time: "4 min read" }
];

export default function Featured() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Stories</h2>
          <p className="text-xl text-dark-200">Discover the latest insights from our community</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-dark-900 rounded-2xl overflow-hidden border border-dark-800 hover:border-primary-500/50 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-primary-600 to-primary-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 text-xs font-medium bg-primary-500/10 text-primary-400 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-dark-200">{post.time}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-400 transition">
                  {post.title}
                </h3>
                <Link href={`/posts/${post.id}`} className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-2">
                  Read more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/posts" className="px-8 py-3 bg-dark-800 hover:bg-dark-700 text-white rounded-lg font-medium border border-dark-700 inline-block transition">
            View All Stories
          </Link>
        </div>
      </div>
    </section>
  );
}
