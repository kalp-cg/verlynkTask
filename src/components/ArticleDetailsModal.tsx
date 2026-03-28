import type { Article } from '../types/news'

interface ArticleDetailsModalProps {
  article: Article | null
  onClose: () => void
  isFavorite: boolean
  onToggleFavorite: (article: Article) => void
}

export function ArticleDetailsModal({
  article,
  onClose,
  isFavorite,
  onToggleFavorite,
}: ArticleDetailsModalProps) {
  if (!article) {
    return null
  }

  return (
    <div className="details-overlay" role="dialog" aria-modal="true">
      <div className="details-panel">
        <button className="close-btn" onClick={onClose} type="button" aria-label="Close article details">
          Close
        </button>

        <img src={article.imageUrl} alt={article.title} className="details-image" />
        <p className="details-source">{article.source}</p>
        <h2>{article.title}</h2>
        <p>{article.description}</p>
        <p>{article.content}</p>
        <div className="details-actions">
          <button type="button" onClick={() => onToggleFavorite(article)}>
            {isFavorite ? 'Remove Favorite' : 'Save to Favorites'}
          </button>
          <a href={article.url} target="_blank" rel="noreferrer">
            Read Full Article
          </a>
        </div>
      </div>
    </div>
  )
}
