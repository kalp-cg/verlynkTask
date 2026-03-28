import type { Article } from '../types/news'
import { ArticleCard } from './ArticleCard'

interface FavoritesPanelProps {
  favorites: Article[]
  onOpen: (article: Article) => void
  onToggleFavorite: (article: Article) => void
}

export function FavoritesPanel({
  favorites,
  onOpen,
  onToggleFavorite,
}: FavoritesPanelProps) {
  if (favorites.length === 0) {
    return (
      <section className="news-section">
        <h2>Favorites</h2>
        <p className="empty">
          No favorites yet. Save articles from the dashboard to access them here.
        </p>
      </section>
    )
  }

  const ids = new Set(favorites.map((article) => article.id))

  return (
    <section className="news-section">
      <div className="section-head">
        <h2>Favorites</h2>
        <span>{favorites.length} saved</span>
      </div>
      <div className="grid">
        {favorites.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            isFavorite={ids.has(article.id)}
            onOpen={onOpen}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  )
}
