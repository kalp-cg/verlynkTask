import { CATEGORY_LABELS } from '../constants/news'
import type { Article, NewsCategory } from '../types/news'
import { ArticleCard } from './ArticleCard'

interface CategorySectionProps {
  category: NewsCategory
  articles: Article[]
  favoriteIds: Set<string>
  onOpen: (article: Article) => void
  onToggleFavorite: (article: Article) => void
}

export function CategorySection({
  category,
  articles,
  favoriteIds,
  onOpen,
  onToggleFavorite,
}: CategorySectionProps) {
  return (
    <section className="news-section">
      <div className="section-head">
        <h2>{CATEGORY_LABELS[category]}</h2>
        <span>{articles.length} headlines</span>
      </div>

      {articles.length === 0 ? (
        <p className="empty">No articles available in this category right now.</p>
      ) : (
        <div className="grid">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              isFavorite={favoriteIds.has(article.id)}
              onOpen={onOpen}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  )
}
