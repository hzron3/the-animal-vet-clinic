// "use client";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType, CSSProperties } from "react";
import {
  FaPaw,
  FaClock,
  FaCalendarAlt,
  FaArrowLeft,
  FaArrowRight,
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaTag,
} from "react-icons/fa";
import {
  BLOG_POSTS,
  getPostBySlug,
  getRelatedPosts,
  C,
  type BlogPost,
} from "@/lib/blogData";

/* ─── Static params for SSG ─── */
export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

/* ─── Metadata ─── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} — The Animal Doctor Blog`,
    description: post.excerpt,
  };
}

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
      className={`flex items-center justify-center rounded-full text-sm font-bold ${className}`}
      style={{
        background: `linear-gradient(135deg, ${C.beigeLt}, ${C.beige})`,
        color: C.greenDark,
      }}
    >
      {initials}
    </div>
  );
}

/* ─── Content renderer ─── */
function ArticleContent({ content }: { content: string[] }) {
  return (
    <div className="space-y-0">
      {content.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="mb-4 mt-10 text-xl font-bold tracking-tight first:mt-0 sm:text-2xl"
              style={{ color: C.navy }}
            >
              {block.replace("## ", "")}
            </h2>
          );
        }
        return (
          <p key={i} className="mb-5 text-[15.5px] leading-[1.8] text-gray-600">
            {block}
          </p>
        );
      })}
    </div>
  );
}

/* ─── Related post card ─── */
function RelatedCard({ post }: { post: BlogPost }) {
  const Icon = post.categoryIcon;
  return (
    <Link
      href={`/our-blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ backgroundColor: C.cream }}
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm"
          style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
        >
          <Icon className="h-3 w-3" />
          {post.categoryLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-gray-400">
          {post.publishedAt} · {post.readTime}
        </p>
        <h3
          className="mt-1.5 text-sm font-bold leading-snug"
          style={{ color: C.navy }}
        >
          {post.title}
        </h3>
        <span
          className="mt-auto pt-3 text-xs font-semibold transition-colors group-hover:underline"
          style={{ color: C.green }}
        >
          Read article →
        </span>
      </div>
    </Link>
  );
}

/* ─── Sidebar: recent posts ─── */
function SidebarRecentPosts({ currentSlug }: { currentSlug: string }) {
  const recent = BLOG_POSTS.filter((p) => p.slug !== currentSlug).slice(0, 5);
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h3
        className="mb-4 text-xs font-bold uppercase tracking-widest"
        style={{ color: C.green }}
      >
        Recent Articles
      </h3>
      <ul className="space-y-4">
        {recent.map((p) => {
          const Icon = p.categoryIcon;
          return (
            <li key={p.slug}>
              <Link
                href={`/our-blog/${p.slug}`}
                className="group flex items-start gap-3"
              >
                <div
                  className="relative mt-0.5 h-14 w-14 shrink-0 overflow-hidden rounded-lg"
                  style={{ backgroundColor: C.cream }}
                >
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className="line-clamp-2 text-xs font-semibold leading-snug transition-colors group-hover:underline"
                    style={{ color: C.navy }}
                  >
                    {p.title}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[10px] text-gray-400">
                    <Icon className="h-2.5 w-2.5" />
                    {p.categoryLabel}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─── Sidebar: categories ─── */
function SidebarCategories() {
  const cats = [
    ...new Map(
      BLOG_POSTS.map((p) => [
        p.category,
        {
          key: p.category,
          label: p.categoryLabel,
          icon: p.categoryIcon as ComponentType<{
            className?: string;
            style?: CSSProperties;
          }>,
        },
      ]),
    ).values(),
  ];
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h3
        className="mb-4 text-xs font-bold uppercase tracking-widest"
        style={{ color: C.green }}
      >
        Categories
      </h3>
      <ul className="space-y-1">
        {cats.map(({ key, label, icon: Icon }) => {
          const count = BLOG_POSTS.filter((p) => p.category === key).length;
          return (
            <li key={key}>
              <Link
                href={`/our-blog?category=${key}`}
                className="group flex items-center justify-between rounded-lg px-3 py-2 transition-colors hover:bg-gray-50"
              >
                <span className="flex items-center gap-2 text-sm text-gray-600 group-hover:text-gray-900">
                  <Icon className="h-3.5 w-3.5" style={{ color: C.green }} />
                  {label}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-xs font-semibold"
                  style={{ backgroundColor: C.cream, color: C.greenDark }}
                >
                  {count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─── Sidebar: share ─── */
function SidebarShare({
  title,
  shareUrl,
}: {
  title: string;
  shareUrl: string;
}) {
  const links = [
    {
      icon: FaWhatsapp,
      label: "WhatsApp",
      color: "#25D366",
      href: `https://wa.me/?text=${encodeURIComponent(title + " " + shareUrl)}`,
    },
    {
      icon: FaTwitter,
      label: "Twitter / X",
      color: "#1DA1F2",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      icon: FaFacebookF,
      label: "Facebook",
      color: "#1877F2",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
  ];
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h3
        className="mb-4 text-xs font-bold uppercase tracking-widest"
        style={{ color: C.green }}
      >
        Share This Article
      </h3>
      <div className="flex flex-col gap-2">
        {links.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:shadow-sm"
            style={{ backgroundColor: s.color + "10" }}
          >
            <s.icon className="h-4 w-4" style={{ color: s.color }} />
            {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);
  const Icon = post.categoryIcon;

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;

  const shareUrl = `https://theanimaldoctor.co.ke/our-blog/${post.slug}`;

  return (
    <main className="bg-white">
      {/* ── Hero cover image with title overlay ── */}
      <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden md:h-[65vh]">
        {/* Cover photo */}
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        {/* Gradient overlay — dark at bottom, transparent at top */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.78) 100%)",
          }}
        />

        {/* Content anchored to bottom of hero */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Breadcrumb */}
            <nav className="mb-4 flex items-center gap-1.5 text-xs text-white/60">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/our-blog"
                className="transition-colors hover:text-white"
              >
                Blog
              </Link>
              <span>/</span>
              <span className="line-clamp-1 text-white/80">{post.title}</span>
            </nav>

            {/* Category badge + meta row */}
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
                style={{ backgroundColor: C.green + "cc" }}
              >
                <Icon className="h-3 w-3" />
                {post.categoryLabel}
              </span>
              <span className="flex items-center gap-1 text-xs text-white/70">
                <FaCalendarAlt className="h-2.5 w-2.5" />
                {post.publishedAt}
              </span>
              <span className="flex items-center gap-1 text-xs text-white/70">
                <FaClock className="h-2.5 w-2.5" />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="max-w-3xl text-2xl font-bold leading-tight tracking-tight text-white drop-shadow sm:text-3xl lg:text-4xl xl:text-5xl">
              {post.title}
            </h1>

            {/* Author row */}
            <div className="mt-4 flex items-center gap-3">
              <AuthorAvatar
                name={post.author.name}
                className="h-9 w-9 ring-2 ring-white/30"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  {post.author.name}
                </p>
                <p className="text-xs text-white/60">{post.author.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Body: article + sidebar ── */}
      <section className="px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
            {/* ── Left: article ── */}
            <div>
              {/* Excerpt lead */}
              <p
                className="mb-8 border-l-4 pl-5 text-base font-medium italic text-gray-500 sm:text-lg"
                style={{ borderColor: C.beige }}
              >
                {post.excerpt}
              </p>

              <ArticleContent content={post.content} />

              {/* Tags */}
              <div className="mt-10 flex flex-wrap gap-2 border-t border-gray-100 pt-8">
                <span className="mr-1 flex items-center gap-1 text-xs text-gray-400">
                  <FaTag className="h-3 w-3" /> Tags:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1 text-xs font-medium transition-colors hover:bg-gray-50"
                    style={{ borderColor: C.beige, color: C.greenDark }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Author card */}
              <div
                className="mt-10 flex items-start gap-4 rounded-2xl p-6"
                style={{ backgroundColor: C.cream + "70" }}
              >
                <AuthorAvatar
                  name={post.author.name}
                  className="h-14 w-14 shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                    Written by
                  </p>
                  <p
                    className="mt-1 text-base font-bold"
                    style={{ color: C.navy }}
                  >
                    {post.author.name}
                  </p>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {post.author.role} at The Animal Doctor Vet Clinic, Nairobi.
                  </p>
                </div>
              </div>

              {/* Prev / Next */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {prevPost ? (
                  <Link
                    href={`/our-blog/${prevPost.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md"
                  >
                    <FaArrowLeft className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform group-hover:-translate-x-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">Previous</p>
                      <p
                        className="mt-0.5 line-clamp-2 text-sm font-semibold"
                        style={{ color: C.navy }}
                      >
                        {prevPost.title}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}
                {nextPost ? (
                  <Link
                    href={`/our-blog/${nextPost.slug}`}
                    className="group flex items-center justify-end gap-3 rounded-xl border border-gray-100 bg-white p-5 text-right shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">Next</p>
                      <p
                        className="mt-0.5 line-clamp-2 text-sm font-semibold"
                        style={{ color: C.navy }}
                      >
                        {nextPost.title}
                      </p>
                    </div>
                    <FaArrowRight className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </div>

            {/* ── Right: sidebar ── */}
            <aside className="space-y-6 lg:block">
              <div className="sticky top-24 space-y-6">
                <SidebarShare title={post.title} shareUrl={shareUrl} />
                <SidebarRecentPosts currentSlug={post.slug} />
                <SidebarCategories />

                {/* CTA card */}
                <div
                  className="rounded-2xl p-6 text-center"
                  style={{ backgroundColor: C.green }}
                >
                  <FaPaw className="mx-auto mb-3 h-8 w-8 text-white/70" />
                  <h4 className="text-base font-bold text-white">
                    Concerned about your pet?
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    Our vets are ready to help. Book an appointment today.
                  </p>
                  <Link
                    href="/book-appointment"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-90"
                    style={{ color: C.green }}
                  >
                    <FaCalendarAlt className="h-3 w-3" />
                    Book Appointment
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Related posts ── */}
      {related.length > 0 && (
        <section
          className="px-6 py-16 lg:px-8"
          style={{ backgroundColor: C.cream + "50" }}
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-end justify-between">
              <h2
                className="text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: C.navy }}
              >
                You might also like
              </h2>
              <Link
                href="/our-blog"
                className="hidden text-sm font-semibold transition-colors hover:underline sm:block"
                style={{ color: C.green }}
              >
                All articles →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <RelatedCard key={r.slug} post={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Bottom CTA ── */}
      <section
        className="px-6 py-16 lg:px-8"
        style={{ backgroundColor: C.cream }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: C.navy }}
          >
            Concerned about your pet's health?
          </h2>
          <p className="mt-3 text-gray-500">
            Our team is here to help — book an appointment or reach out for
            advice.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.green }}
            >
              <FaCalendarAlt className="h-3.5 w-3.5" />
              Book an appointment
            </Link>
            <Link
              href="/our-blog"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors hover:bg-white"
              style={{ borderColor: C.green, color: C.green }}
            >
              <FaArrowLeft className="h-3 w-3" />
              All articles
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
