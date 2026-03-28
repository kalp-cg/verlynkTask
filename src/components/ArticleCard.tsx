import type { Article } from '../types/news'

interface ArticleCardProps {
  article: Article
  isFavorite: boolean
  onOpen: (article: Article) => void
  onToggleFavorite: (article: Article) => void
}

const formatDate = (publishedAt: string): string => {
  const date = new Date(publishedAt)
  return Number.isNaN(date.getTime())
    ? 'Unknown date'
    : date.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
      })
}

export function ArticleCard({
  article,
  isFavorite,
  onOpen,
  onToggleFavorite,
}: ArticleCardProps) {
  return (
    <article className="article-card">
      <button
        type="button"
        className="article-link"
        onClick={() => onOpen(article)}
        aria-label={`Open details for ${article.title}`}
      >
        <img src={article.imageUrl} alt={article.title} loading="lazy" />
        <h3>{article.title}</h3>
      </button>
      <p>{article.description}</p>
      <div className="card-meta">
        <span>{article.source}</span>
        <span>{formatDate(article.publishedAt)}</span>
      </div>
      <button
        type="button"
        className="favorite-btn"
        onClick={() => onToggleFavorite(article)}
      >
        {isFavorite ? 'Remove Favorite' : 'Save to Favorites'}
      </button>
    </article>
  )
}
