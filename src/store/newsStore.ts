import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { NEWS_CATEGORIES } from '../constants/news'
import { fetchByKeyword, fetchTopHeadlines } from '../services/newsApi'
import type { Article, NewsCategory } from '../types/news'

const emptyArticlesByCategory = (): Record<NewsCategory, Article[]> => ({
  technology: [],
  business: [],
  sports: [],
})

interface NewsState {
  articlesByCategory: Record<NewsCategory, Article[]>
  searchResults: Article[]
  favorites: Article[]
  selectedArticle: Article | null
  activeQuery: string
  isLoading: boolean
  error: string | null
  lastUpdated: string | null
  fetchAllCategories: () => Promise<void>
  searchArticles: (keyword: string) => Promise<void>
  clearSearch: () => void
  selectArticle: (article: Article) => void
  closeArticleDetails: () => void
  toggleFavorite: (article: Article) => void
  removeFavorite: (articleId: string) => void
  clearError: () => void
}

export const useNewsStore = create<NewsState>()(
  persist(
    (set, get) => ({
      articlesByCategory: emptyArticlesByCategory(),
      searchResults: [],
      favorites: [],
      selectedArticle: null,
      activeQuery: '',
      isLoading: false,
      error: null,
      lastUpdated: null,
      fetchAllCategories: async () => {
        set({ isLoading: true, error: null })

        const settled = await Promise.allSettled(
          NEWS_CATEGORIES.map(async (category) => {
            const articles = await fetchTopHeadlines(category)
            return { category, articles }
          }),
        )

        const updatedBuckets = emptyArticlesByCategory()
        const successCount = settled.filter(
          (result) => result.status === 'fulfilled',
        ).length

        settled.forEach((result) => {
          if (result.status === 'fulfilled') {
            updatedBuckets[result.value.category] = result.value.articles
          }
        })

        if (successCount === 0) {
          set({
            isLoading: false,
            error: 'Unable to load headlines. Check API key/network and try again.',
          })
          return
        }

        set({
          articlesByCategory: updatedBuckets,
          isLoading: false,
          lastUpdated: new Date().toISOString(),
        })
      },
      searchArticles: async (keyword: string) => {
        const term = keyword.trim()

        if (!term) {
          set({ searchResults: [], activeQuery: '', error: null })
          return
        }

        set({ isLoading: true, error: null, activeQuery: term })

        try {
          const results = await fetchByKeyword(term)

          set({
            searchResults: results,
            isLoading: false,
            lastUpdated: new Date().toISOString(),
          })
        } catch (error) {
          set({
            isLoading: false,
            searchResults: [],
            error:
              error instanceof Error
                ? error.message
                : 'Search failed. Please try again.',
          })
        }
      },
      clearSearch: () => set({ searchResults: [], activeQuery: '', error: null }),
      selectArticle: (article: Article) => set({ selectedArticle: article }),
      closeArticleDetails: () => set({ selectedArticle: null }),
      toggleFavorite: (article: Article) => {
        const { favorites } = get()
        const exists = favorites.some((item) => item.id === article.id)

        if (exists) {
          set({ favorites: favorites.filter((item) => item.id !== article.id) })
          return
        }

        set({ favorites: [article, ...favorites] })
      },
      removeFavorite: (articleId: string) => {
        const { favorites } = get()
        set({ favorites: favorites.filter((item) => item.id !== articleId) })
      },
      clearError: () => set({ error: null }),
    }),
    {
      name: 'news-favorites-storage',
      partialize: (state) => ({ favorites: state.favorites }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
