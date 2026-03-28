import type { NewsCategory } from '../types/news'

export const NEWS_CATEGORIES: NewsCategory[] = [
  'technology',
  'business',
  'sports',
]

export const CATEGORY_LABELS: Record<NewsCategory, string> = {
  technology: 'Technology',
  business: 'Business',
  sports: 'Sports',
}
