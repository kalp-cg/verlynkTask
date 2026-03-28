import type {
  Article,
  NewsApiArticle,
  NewsApiResponse,
  NewsCategory,
} from '../types/news'

const BASE_URL = import.meta.env.VITE_NEWS_API_BASE_URL ?? 'https://newsapi.org/v2'
const COUNTRY = import.meta.env.VITE_NEWS_COUNTRY ?? 'us'
const PAGE_SIZE = Number(import.meta.env.VITE_NEWS_PAGE_SIZE ?? '12')
const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=900&q=80'

const getApiKey = (): string => {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY

  if (!apiKey) {
    throw new Error(
      'Missing API key. Add VITE_NEWS_API_KEY in a .env file to fetch live headlines.',
    )
  }

  return apiKey
}

const mapArticle = (item: NewsApiArticle): Article => {
  const stableId = item.url || `${item.source.name}-${item.publishedAt}`

  return {
    id: stableId,
    title: item.title,
    description: item.description ?? 'No description available for this article.',
    imageUrl: item.urlToImage ?? FALLBACK_IMAGE,
    url: item.url,
    source: item.source.name,
    publishedAt: item.publishedAt,
    content: item.content ?? 'No additional content available.',
  }
}

const request = async (
  path: string,
  params: Record<string, string>,
): Promise<Article[]> => {
  const apiKey = getApiKey()
  const query = new URLSearchParams({ ...params, apiKey }).toString()
  const endpoint = `${BASE_URL}${path}?${query}`

  const response = await fetch(endpoint)
  const data = (await response.json()) as NewsApiResponse

  if (!response.ok || data.status === 'error') {
    throw new Error(data.message ?? 'Failed to fetch news from the API.')
  }

  if (!data.articles) {
    return []
  }

  const uniqueByUrl = new Map<string, Article>()

  data.articles
    .filter((article) => article.url && article.title)
    .forEach((article) => {
      uniqueByUrl.set(article.url, mapArticle(article))
    })

  return Array.from(uniqueByUrl.values())
}

export const fetchTopHeadlines = async (
  category: NewsCategory,
): Promise<Article[]> => {
  return request('/top-headlines', {
    category,
    country: COUNTRY,
    pageSize: String(PAGE_SIZE),
  })
}

export const fetchByKeyword = async (keyword: string): Promise<Article[]> => {
  const term = keyword.trim()

  if (term.length < 2) {
    throw new Error('Please enter at least 2 characters to search.')
  }

  return request('/everything', {
    q: term,
    language: 'en',
    sortBy: 'publishedAt',
    pageSize: String(PAGE_SIZE),
  })
}
