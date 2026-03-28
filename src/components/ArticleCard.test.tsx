import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ArticleCard } from './ArticleCard'
import type { Article } from '../types/news'

const article: Article = {
  id: 'a1',
  title: 'Sample Headline',
  description: 'Sample description',
  imageUrl: 'https://example.com/cover.jpg',
  url: 'https://example.com/full',
  source: 'Example News',
  publishedAt: '2026-03-28T00:00:00.000Z',
  content: 'Sample content',
}

describe('ArticleCard', () => {
  it('opens details when headline is clicked', () => {
    const onOpen = vi.fn()
    const onToggleFavorite = vi.fn()

    render(
      <ArticleCard
        article={article}
        isFavorite={false}
        onOpen={onOpen}
        onToggleFavorite={onToggleFavorite}
      />, 
    )

    fireEvent.click(screen.getByRole('button', { name: /open details/i }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onOpen).toHaveBeenCalledWith(article)
  })

  it('toggles favorite state', () => {
    const onOpen = vi.fn()
    const onToggleFavorite = vi.fn()

    render(
      <ArticleCard
        article={article}
        isFavorite={false}
        onOpen={onOpen}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: /save to favorites/i }))
    expect(onToggleFavorite).toHaveBeenCalledWith(article)
  })
})
