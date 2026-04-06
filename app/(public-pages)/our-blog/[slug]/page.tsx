// "use client";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaPaw,
  FaClock,
  FaCalendarAlt,
  FaArrowLeft,
  FaArrowRight,
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaLink,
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
    <div className="prose-custom">
      {content.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="mb-3 mt-10 text-xl font-bold tracking-tight first:mt-0 sm:text-2xl"
              style={{ color: C.navy }}
            >
              {block.replace("## ", "")}
            </h2>
          );
        }
        return (
          <p key={i} className="mb-4 text-[15px] leading-relaxed text-gray-600">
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
          sizes="33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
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
          className="mt-auto pt-3 text-xs font-semibold"
          style={{ color: C.green }}
        >
          Read →
        </span>
      </div>
    </Link>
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

  const related = getRelatedPosts((await params).slug, 3);
  const Icon = post.categoryIcon;

  // Prev / Next navigation
  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;

  const shareUrl = `https://theanimaldoctor.co.ke/our-blog/${post.slug}`;

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-6 pt-20 pb-0 lg:px-8 lg:pt-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(170deg, ${C.cream} 0%, white 40%)`,
          }}
        />

        <div className="mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-gray-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/our-blog"
              className="transition-colors hover:text-gray-600"
            >
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-500 line-clamp-1">{post.title}</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: C.cream, color: C.green }}
            >
              <Icon className="h-3 w-3" />
              {post.categoryLabel}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <FaCalendarAlt className="h-3 w-3" />
              {post.publishedAt}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <FaClock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1
            className="mt-4 text-3xl font-bold tracking-tighter sm:text-4xl lg:text-5xl"
            style={{ color: C.navy }}
          >
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-4 text-lg text-gray-500">{post.excerpt}</p>

          {/* Author */}
          <div className="mt-6 flex items-center gap-3">
            <AuthorAvatar name={post.author.name} className="h-11 w-11" />
            <div>
              <p className="text-sm font-semibold" style={{ color: C.navy }}>
                {post.author.name}
              </p>
              <p className="text-xs text-gray-400">{post.author.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cover image ── */}
      <section className="px-6 pt-10 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div
            className="relative aspect-[2/1] overflow-hidden rounded-2xl shadow-xl"
            style={{ backgroundColor: C.cream }}
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Article body ── */}
      <section className="px-6 py-12 lg:px-8">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-12 lg:grid-cols-[1fr_12rem]">
          {/* Content */}
          <article>
            <ArticleContent content={post.content} />

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2 border-t border-gray-100 pt-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1 text-xs font-medium"
                  style={{ borderColor: C.beige, color: C.greenDark }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>

          {/* Sidebar — share + sticky */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Share
              </p>
              {[
                {
                  icon: FaWhatsapp,
                  href: `https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`,
                  label: "WhatsApp",
                },
                {
                  icon: FaTwitter,
                  href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`,
                  label: "Twitter",
                },
                {
                  icon: FaFacebookF,
                  href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                  label: "Facebook",
                },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all duration-200 hover:text-white"
                  //   onMouseEnter={(e) => {
                  //     e.currentTarget.style.backgroundColor = C.green;
                  //     e.currentTarget.style.borderColor = C.green;
                  //   }}
                  //   onMouseLeave={(e) => {
                  //     e.currentTarget.style.backgroundColor = "";
                  //     e.currentTarget.style.borderColor = "";
                  //   }}
                  title={`Share on ${s.label}`}
                >
                  <s.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* ── Mobile share bar ── */}
      <section className="px-6 pb-8 lg:hidden lg:px-8">
        <div
          className="mx-auto flex max-w-4xl items-center gap-3 rounded-xl px-5 py-3"
          style={{ backgroundColor: C.cream }}
        >
          <span className="text-xs font-semibold text-gray-500">Share:</span>
          {[
            {
              icon: FaWhatsapp,
              href: `https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`,
            },
            {
              icon: FaTwitter,
              href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`,
            },
            {
              icon: FaFacebookF,
              href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
            },
          ].map((s, i) => (
            <Link
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:text-gray-800"
              style={{ backgroundColor: "white" }}
            >
              <s.icon className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── Author card ── */}
      <section className="px-6 pb-12 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <AuthorAvatar
              name={post.author.name}
              className="h-14 w-14 shrink-0"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Written by
              </p>
              <p className="mt-1 text-base font-bold" style={{ color: C.navy }}>
                {post.author.name}
              </p>
              <p className="text-sm text-gray-500">
                {post.author.role} at The Animal Doctor Vet Clinic, Nairobi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Prev / Next ── */}
      <section className="px-6 pb-12 lg:px-8">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {prevPost ? (
            <Link
              href={`/our-blog/${prevPost.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md"
              //   onMouseEnter={(e) =>
              //     (e.currentTarget.style.backgroundColor = C.cream)
              //   }
              //   onMouseLeave={(e) =>
              //     (e.currentTarget.style.backgroundColor = "white")
              //   }
            >
              <FaArrowLeft className="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform group-hover:-translate-x-0.5" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Previous</p>
                <p
                  className="mt-0.5 truncate text-sm font-semibold"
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
              //   onMouseEnter={(e) =>
              //     (e.currentTarget.style.backgroundColor = C.cream)
              //   }
              //   onMouseLeave={(e) =>
              //     (e.currentTarget.style.backgroundColor = "white")
              //   }
            >
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Next</p>
                <p
                  className="mt-0.5 truncate text-sm font-semibold"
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
      </section>

      {/* ── Related posts ── */}
      {related.length > 0 && (
        <section
          className="px-6 py-16 lg:px-8"
          style={{ backgroundColor: C.cream + "40" }}
        >
          <div className="mx-auto max-w-4xl">
            <h2
              className="text-center text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: C.navy }}
            >
              You might also like
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <RelatedCard key={r.slug} post={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section
        className="px-6 py-16 lg:px-8"
        style={{ backgroundColor: C.cream }}
      >
        <div className="mx-auto max-w-xl text-center">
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
