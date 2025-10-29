"use client";
import Link from "next/link";

const categories = [
  { name: "Technology", count: 245, icon: "💻" },
  { name: "Design", count: 189, icon: "🎨" },
  { name: "Business", count: 156, icon: "💼" },
  { name: "Development", count: 312, icon: "⚡" },
  { name: "Marketing", count: 128, icon: "📈" },
  { name: "Lifestyle", count: 203, icon: "✨" }
];

export default function Categories() {
  return (
    <section className="py-20 bg-dark-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Explore Topics</h2>
          <p className="text-xl text-dark-200">Find stories that match your interests</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/categories/${cat.name.toLowerCase()}`}
              className="group p-6 bg-dark-900 rounded-xl border border-dark-800 hover:border-primary-500/50 hover:shadow-glow transition-all text-center"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition">{cat.icon}</div>
              <h3 className="font-semibold mb-1 group-hover:text-primary-400 transition">{cat.name}</h3>
              <p className="text-sm text-dark-200">{cat.count} stories</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
