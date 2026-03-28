export type NewsCategory = 'technology' | 'business' | 'sports'

export interface Article {
  id: string
  title: string
  description: string
  imageUrl: string
  url: string
  source: string
  publishedAt: string
  content: string
}

export interface NewsApiSource {
  id: string | null
  name: string
}

export interface NewsApiArticle {
  source: NewsApiSource
  author: string | null
  title: string
  description: string | null
  url: string
  urlToImage: string | null
  publishedAt: string
  content: string | null
}

export interface NewsApiResponse {
  status: 'ok' | 'error'
  totalResults?: number
  articles?: NewsApiArticle[]
  code?: string
  message?: string
}
