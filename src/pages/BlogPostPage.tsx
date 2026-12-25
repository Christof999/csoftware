import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Abschluss, Seitenkopf } from '../components/Bausteine'
import { BlogProse } from '../components/blog/BlogProse'
import { fetchBlogPostFromApi } from '../lib/blogApi'
import { formatBlogDate } from '../lib/blogPosts'
import { getPrerenderedPost } from '../lib/blogPrerenderStore'
import { getLocalBlogListItems, getLocalBlogPostBySlug } from '../lib/localBlogPosts'
import { blogPostRouteMeta, canonicalUrl } from '../seo/routeMeta'
import { blogPostBreadcrumbJsonLd, blogPostingJsonLd } from '../seo/schema'
import { useJsonLd, usePageHead } from '../seo/usePageHead'
import type { BlogPost } from '../types/blog'
import { SITE_NAME } from '../site'

export function BlogPostPage() {
  const { slug: slugParam } = useParams<{ slug: string }>()
  const slug = slugParam ? decodeURIComponent(slugParam) : ''

  // Mitgelieferte Beiträge stehen sofort da; der Effekt übernimmt danach eine
  // Firestore-Fassung, falls es zum Slug eine gibt.
  const initialPost = getPrerenderedPost(slug) ?? getLocalBlogPostBySlug(slug)

  const [post, setPost] = useState<BlogPost | null>(initialPost)
  const [loading, setLoading] = useState(initialPost === null)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      if (!slug) {
        setNotFound(true)
        setLoading(false)
        return
      }

      try {
        const data = await fetchBlogPostFromApi(slug)
        if (cancelled) return
        if (!data) {
          setNotFound(true)
          setPost(null)
        } else {
          setPost(data)
          setNotFound(false)
        }
        setError(null)
      } catch (e) {
        if (!cancelled) {
          setError(
            e instanceof Error
              ? e.message
              : 'Beitrag konnte nicht geladen werden.',
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    const local = getLocalBlogPostBySlug(slug)
    setLoading(local === null)
    setNotFound(false)
    setPost(local)
    void load()

    return () => {
      cancelled = true
    }
  }, [slug])

  const alle = getLocalBlogListItems()
  const stelle = alle.findIndex((item) => item.slug === slug)
  const weitere = [...alle.slice(stelle + 1), ...alle].filter((item) => item.slug !== slug).slice(0, 3)

  const pathname = slug ? `/blog/${slug}` : '/blog'
  const canonical = canonicalUrl(pathname)

  const pageMeta = useMemo(() => {
    if (!post) return null
    // Gleiche Quelle wie der Prerender (src/prerender.tsx) — Roh-HTML und
    // gerendertes DOM dürfen bei Titel/Description/Canonical nicht auseinanderlaufen.
    const meta = blogPostRouteMeta(post)
    return {
      ...meta,
      canonical: canonical || undefined,
      ogType: 'article' as const,
    }
  }, [post, canonical])

  usePageHead(
    notFound
      ? {
          title: `Beitrag nicht gefunden | Blog · ${SITE_NAME}`,
          description: `Unter diesem Link ist kein Beitrag veröffentlicht.`,
          indexable: false,
        }
      : pageMeta,
  )

  const postingLd = useMemo(
    () => (post ? blogPostingJsonLd(post, pathname) : null),
    [post, pathname],
  )
  const breadcrumbLd = useMemo(
    () => (post ? blogPostBreadcrumbJsonLd(post.title, pathname) : null),
    [post, pathname],
  )

  useJsonLd('jsonld-blog-posting', postingLd)
  useJsonLd('jsonld-blog-breadcrumbs', breadcrumbLd)

  if (notFound && !loading) {
    return (
      <Seitenkopf titel="Diesen Beitrag gibt es nicht.">
        <p>Unter diesem Link ist kein Beitrag veröffentlicht.</p>
        <Link to="/blog" className="btn-rot">
          Alle Beiträge
        </Link>
      </Seitenkopf>
    )
  }

  return (
    <>
      <section className="bg-ink pb-14 pt-10 text-paper sm:pb-20 sm:pt-14">
        <div className="rand">
          <nav aria-label="Brotkrumen" className="flex items-center gap-2 text-[17px] text-paper/80">
            <Link to="/blog" className="py-2 underline underline-offset-4 hover:text-paper">
              Blog
            </Link>
            {post && (
              <>
                <span aria-hidden>/</span>
                <time dateTime={post.publishedAt.toISOString()}>{formatBlogDate(post.publishedAt)}</time>
              </>
            )}
          </nav>
          {loading && (
            <p className="mt-8 text-lg" role="status">
              Beitrag wird geladen
            </p>
          )}
          {error && !post && (
            <p className="mt-8 text-lg" role="alert">
              {error}
            </p>
          )}
          {post && (
            <h1 className="plakat mt-8 max-w-[24ch] text-balance text-[clamp(min(10vw,2.6rem),5.4vw,6.25rem)] [overflow-wrap:break-word] sm:mt-12">
              {post.title}
            </h1>
          )}
        </div>
      </section>

      {post && (
        <>
          <article className="bg-paper py-14 sm:py-20">
            <div className="rand lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
              <p className="mb-10 max-w-sm self-start text-balance text-xl font-semibold leading-snug tracking-tight lg:sticky lg:top-24">
                {post.metaDescription}
              </p>
              <BlogProse html={post.content} className="max-w-2xl" />
            </div>
          </article>
          <section className="bg-gallery-surface py-16 sm:py-24">
            <h2 className="rand h-abschnitt">Weiterlesen</h2>
            <ul className="rand mt-8 grid gap-x-8 sm:mt-12 lg:grid-cols-3">
              {weitere.map((item) => (
                <li key={item.slug} className="border-t border-ink">
                  <Link
                    to={`/blog/${item.slug}`}
                    className="block py-6 text-2xl font-semibold leading-tight tracking-tight hover:text-brand-text"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <Abschluss titel="Passt das zu Ihrem Betrieb?">
            Schildern Sie kurz Ihren Ablauf. Das Erstgespräch ist kostenlos, die Antwort kommt innerhalb
            eines Werktags.
          </Abschluss>
        </>
      )}
    </>
  )
}
