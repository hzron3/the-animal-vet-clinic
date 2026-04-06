"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaPaw,
  FaCalendarAlt,
  FaClock,
  FaArrowRight,
  FaSearch,
} from "react-icons/fa";
import { BLOG_POSTS, CATEGORIES, C, type BlogPost } from "@/lib/blogData";

/* ─── Avatar fallback ─── */
function AuthorAvatar({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  return (
    <div
      className={`flex items-center justify-center rounded-full text-xs font-bold ${className}`}
      style={{
        background: `linear-gradient(135deg, ${C.beigeLt}, ${C.beige})`,
        color: C.greenDark,
      }}
    >
      {initials}
    </div>
  );
}

/* ─── Featured post card ─── */
function FeaturedCard({ post }: { post: BlogPost }) {
  const Icon = post.categoryIcon;
  return (
    <Link href={`/our-blog/${post.slug}`} className="group block">
      <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl lg:grid-cols-2">
        <div
          className="relative aspect-[16/10] overflow-hidden lg:aspect-auto"
          style={{ backgroundColor: C.cream }}
        >
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <span
            className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm"
            style={{ color: C.green }}
          >
            Featured
          </span>
        </div>
        <div className="flex flex-col justify-center p-6 lg:p-10 lg:pr-12">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: C.cream, color: C.green }}
            >
              <Icon className="h-3 w-3" />
              {post.categoryLabel}
            </span>
            <span className="text-xs text-gray-400">{post.readTime}</span>
          </div>
          <h2
            className="mt-3 text-2xl font-bold tracking-tight transition-colors duration-200 sm:text-3xl"
            style={{ color: C.navy }}
          >
            {post.title}
          </h2>
          <p className="mt-3 text-sm/6 text-gray-500">{post.excerpt}</p>
          <div className="mt-6 flex items-center gap-3">
            <AuthorAvatar name={post.author.name} className="h-9 w-9" />
            <div>
              <p className="text-sm font-semibold" style={{ color: C.navy }}>
                {post.author.name}
              </p>
              <p className="text-xs text-gray-400">{post.publishedAt}</p>
            </div>
          </div>
          <div
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5"
            style={{ color: C.green }}
          >
            Read article <FaArrowRight className="h-3 w-3" />
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ─── Post card ─── */
function PostCard({ post }: { post: BlogPost }) {
  const Icon = post.categoryIcon;
  return (
    <Link
      href={`/our-blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ backgroundColor: C.cream }}
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <Icon className="h-3 w-3" />
          {post.categoryLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{post.publishedAt}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <FaClock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>
        <h3
          className="mt-2 text-base font-bold leading-snug transition-colors"
          style={{ color: C.navy }}
        >
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-gray-500 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-4">
          <div className="flex items-center gap-2">
            <AuthorAvatar name={post.author.name} className="h-7 w-7" />
            <span className="text-xs font-medium text-gray-600">
              {post.author.name}
            </span>
          </div>
          <span
            className="text-xs font-semibold transition-all group-hover:translate-x-0.5"
            style={{ color: C.green }}
          >
            Read →
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── Page ─── */

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const featured = BLOG_POSTS.filter((p) => p.featured);
  const filtered = BLOG_POSTS.filter((p) => {
    const matchesCat =
      activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  // Show featured section only on "all" with no search
  const showFeatured = activeCategory === "all" && !search;
  const gridPosts = showFeatured
    ? filtered.filter((p) => !p.featured)
    : filtered;

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-6 pt-20 pb-12 lg:px-8 lg:pt-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(170deg, ${C.cream} 0%, white 50%)`,
          }}
        />
        <div
          className="pointer-events-none absolute -top-32 -right-48 -z-10 h-80 w-[36rem] rotate-[-12deg] rounded-full blur-[100px]"
          style={{
            background: `linear-gradient(135deg, ${C.beigeLt} 30%, ${C.green}40 100%)`,
            opacity: 0.5,
          }}
        />

        <div className="mx-auto max-w-7xl">
          <nav className="mb-8 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-gray-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: C.green }}>Blog</span>
          </nav>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
                style={{ backgroundColor: C.cream, color: C.greenDark }}
              >
                <FaPaw className="h-3.5 w-3.5" style={{ color: C.green }} />
                Blog
              </div>
              <h1
                className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl"
                style={{ color: C.navy }}
              >
                Pet care advice you can trust.
              </h1>
              <p className="mt-3 text-lg text-gray-500">
                Practical guides, health tips, and clinic updates — written by
                our veterinary team.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <FaSearch className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-transparent focus:ring-2"
                style={{ "--tw-ring-color": C.green } as React.CSSProperties}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Category pills ── */}
      <section className="sticky top-[69px] z-30 border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              const count =
                cat.key === "all"
                  ? BLOG_POSTS.length
                  : BLOG_POSTS.filter((p) => p.category === cat.key).length;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${isActive ? "border-transparent text-white shadow-sm" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}
                  style={isActive ? { backgroundColor: C.green } : undefined}
                >
                  {cat.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-xs font-semibold ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Featured posts ── */}
      {showFeatured && featured.length > 0 && (
        <section className="px-6 pt-12 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-8">
            {featured.map((post) => (
              <FeaturedCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* ── Posts grid ── */}
      <section className="px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {activeCategory !== "all" && (
            <div
              className="mb-6 flex items-center gap-2 rounded-xl px-5 py-3"
              style={{ backgroundColor: C.cream }}
            >
              <p className="text-sm text-gray-600">
                <span className="font-semibold" style={{ color: C.greenDark }}>
                  {CATEGORIES.find((c) => c.key === activeCategory)?.label}
                </span>{" "}
                — {filtered.length} article{filtered.length !== 1 ? "s" : ""}.
                <button
                  onClick={() => setActiveCategory("all")}
                  className="ml-2 text-sm font-semibold underline"
                  style={{ color: C.green }}
                >
                  Show all
                </button>
              </p>
            </div>
          )}

          {gridPosts.length === 0 ? (
            <div className="py-20 text-center">
              <FaPaw className="mx-auto h-10 w-10" style={{ color: C.beige }} />
              <p
                className="mt-4 text-lg font-semibold"
                style={{ color: C.navy }}
              >
                No articles found.
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try a different category or search term.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section
        className="px-6 py-16 lg:px-8"
        style={{ backgroundColor: C.cream }}
      >
        <div className="mx-auto max-w-xl text-center">
          <h2
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            Get pet care tips in your inbox.
          </h2>
          <p className="mt-3 text-gray-500">
            A monthly email with practical advice from our vets — no spam,
            unsubscribe any time.
          </p>
          <div className="mt-6 flex gap-3">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-transparent focus:ring-2"
              style={{ "--tw-ring-color": C.green } as React.CSSProperties}
            />
            <button
              className="shrink-0 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
}
