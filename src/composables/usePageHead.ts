import { onUnmounted, watchEffect } from 'vue'

// Per-page head tags for routed pages (service pages, case studies). The homepage keeps
// index.html's tags: everything set here is restored when the page unmounts.
const SITE = 'https://precisionfrontend.com'

const metaSelectors = {
  description: 'meta[name="description"]',
  ogTitle: 'meta[property="og:title"]',
  ogDescription: 'meta[property="og:description"]',
  ogUrl: 'meta[property="og:url"]',
  ogImage: 'meta[property="og:image"]',
  twitterTitle: 'meta[name="twitter:title"]',
  twitterDescription: 'meta[name="twitter:description"]'
} as const

type MetaKey = keyof typeof metaSelectors

export interface PageHead {
  title: string
  description: string
  path: string
  image?: string
}

export function usePageHead(getHead: () => PageHead | undefined, options: { noindex?: boolean } = {}) {
  const originalTitle = document.title
  const originals = Object.fromEntries(
    (Object.keys(metaSelectors) as MetaKey[]).map(key => [key, document.querySelector(metaSelectors[key])?.getAttribute('content') ?? null])
  ) as Record<MetaKey, string | null>

  const setMeta = (key: MetaKey, value: string | null) => {
    const el = document.querySelector(metaSelectors[key])
    if (el && value !== null) el.setAttribute('content', value)
  }

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  const createdCanonical = !canonical
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  const originalCanonical = canonical.href

  let robots: HTMLMetaElement | null = null
  if (options.noindex) {
    robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
  }

  watchEffect(() => {
    const head = getHead()
    if (!head) return
    const title = `${head.title} | Precision Frontend`
    const url = SITE + head.path
    document.title = title
    setMeta('description', head.description)
    setMeta('ogTitle', title)
    setMeta('ogDescription', head.description)
    setMeta('ogUrl', url)
    setMeta('twitterTitle', title)
    setMeta('twitterDescription', head.description)
    if (head.image) setMeta('ogImage', SITE + head.image)
    canonical!.href = url
  })

  onUnmounted(() => {
    document.title = originalTitle
    ;(Object.keys(metaSelectors) as MetaKey[]).forEach(key => setMeta(key, originals[key]))
    if (createdCanonical) canonical!.remove()
    else canonical!.href = originalCanonical
    robots?.remove()
  })
}
