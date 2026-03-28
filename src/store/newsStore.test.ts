import { beforeEach, describe, expect, it } from 'vitest'
import type { Article } from '../types/news'
import { useNewsStore } from './newsStore'

const sampleArticle: Article = {
  id: 'sample-1',
  title: 'Title',
  description: 'Description',
  imageUrl: 'https://example.com/image.jpg',
  url: 'https://example.com/read',
  source: 'Source',
  publishedAt: '2026-03-28T00:00:00.000Z',
  content: 'Content',
}

beforeEach(() => {
  localStorage.clear()
  useNewsStore.setState({
    favorites: [],
    selectedArticle: null,
    searchResults: [],
    activeQuery: '',
    error: null,
    isLoading: false,
    articlesByCategory: {
      technology: [],
      business: [],
      sports: [],
    },
    lastUpdated: null,
  })
})

describe('newsStore favorites', () => {
  it('adds and removes favorite using toggleFavorite', () => {
    const { toggleFavorite } = useNewsStore.getState()

    toggleFavorite(sampleArticle)
    expect(useNewsStore.getState().favorites).toHaveLength(1)

    toggleFavorite(sampleArticle)
    expect(useNewsStore.getState().favorites).toHaveLength(0)
  })

  it('removes favorite by id', () => {
    useNewsStore.setState({ favorites: [sampleArticle] })

    useNewsStore.getState().removeFavorite(sampleArticle.id)
    expect(useNewsStore.getState().favorites).toEqual([])
  })
})
