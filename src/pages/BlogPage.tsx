import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seitenkopf } from '../components/Bausteine'
import { BlogListSkeleton } from '../components/blog/BlogListSkeleton'
import {
  fetchBlogListFromApi,
  fetchBlogListManifest,
} from '../lib/blogApi'
import { formatBlogDate } from '../lib/blogPosts'
import { getPrerenderedList } from '../lib/blogPrerenderStore'
import { getLocalBlogListItems } from '../lib/localBlogPosts'
import type { BlogPostListItem } from '../types/blog'

export function BlogPage() {
  // Die Liste steht synchron bereit: im Prerender für echte Links auf
  // /blog/:slug, im Browser aus den mitgelieferten Beiträgen.
  const [posts, setPosts] = useState<BlogPostListItem[]>(
    () => getPrerenderedList() ?? getLocalBlogListItems(),
  )
  const [loading, setLoading] = useState(posts.length === 0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const manifest = await fetchBlogListManifest()
      if (cancelled) return

      if (manifest && manifest.length > 0) {
        setPosts(manifest)
        setLoading(false)
      }

      try {
        const fresh = await fetchBlogListFromApi()
        if (!cancelled) {
          setPosts(fresh)
          setError(null)
        }
      } catch (e) {
        if (!cancelled && (!manifest || manifest.length === 0)) {
          setError(
            e instanceof Error
              ? e.message
              : 'Beiträge konnten nicht geladen werden.',
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const showSkeleton = loading && posts.length === 0

  return (
    <>
      <Seitenkopf titel="Blog für Handwerk und Bau">
        <p>
          Praxis zu E-Rechnung, Arbeitszeit, Nachkalkulation und Posteingang, dazu Websites, SEO und
          Automatisierung.
        </p>
      </Seitenkopf>

      <section className="bg-paper pb-20 sm:pb-28">
        {showSkeleton && (
          <div role="status" aria-live="polite" className="rand py-14">
            <span className="sr-only">Beiträge werden geladen</span>
            <BlogListSkeleton />
          </div>
        )}

        {error && (
          <p className="rand py-14 text-lg" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && posts.length === 0 && (
          <p className="rand py-14 text-lg" role="status">
            Hier erscheinen bald die ersten Beiträge.
          </p>
        )}

        <ul>
          {posts.map((post) => (
            <li key={post.id} className="border-b border-ink">
              <Link
                to={`/blog/${encodeURIComponent(post.slug)}`}
                className="rand grid gap-3 py-8 transition-colors duration-300 hover:bg-ink hover:text-paper lg:grid-cols-[10rem_minmax(0,1fr)_24rem] lg:gap-12 lg:py-10"
              >
                <time dateTime={post.publishedAt.toISOString()} className="text-[17px] opacity-75 lg:pt-1.5">
                  {formatBlogDate(post.publishedAt)}
                </time>
                <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {post.title}
                </h2>
                <p className="text-[17px] leading-snug opacity-80 lg:pt-1.5">{post.metaDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
