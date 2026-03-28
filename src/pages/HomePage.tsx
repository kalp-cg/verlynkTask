import { NEWS_CATEGORIES } from '../constants/news'
import { useShallow } from 'zustand/react/shallow'
import { useNewsStore } from '../store/newsStore'
import { ArticleCard } from '../components/ArticleCard'
import { CategorySection } from '../components/CategorySection'

export function HomePage() {
  const {
    articlesByCategory,
    searchResults,
    activeQuery,
    favorites,
    selectArticle,
    toggleFavorite,
  } = useNewsStore(
    useShallow((state) => ({
      articlesByCategory: state.articlesByCategory,
      searchResults: state.searchResults,
      activeQuery: state.activeQuery,
      favorites: state.favorites,
      selectArticle: state.selectArticle,
      toggleFavorite: state.toggleFavorite,
    })),
  )

  const favoriteIds = new Set(favorites.map((article) => article.id))

  return (
    <>
      {activeQuery ? (
        <section className="news-section">
          <div className="section-head">
            <h2>Search Results for "{activeQuery}"</h2>
            <span>{searchResults.length} matches</span>
          </div>
          {searchResults.length === 0 ? (
            <p className="empty">
              No matching articles found. Try another keyword.
            </p>
          ) : (
            <div className="grid">
              {searchResults.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  isFavorite={favoriteIds.has(article.id)}
                  onOpen={selectArticle}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {NEWS_CATEGORIES.map((category) => (
        <CategorySection
          key={category}
          category={category}
          articles={articlesByCategory[category]}
          favoriteIds={favoriteIds}
          onOpen={selectArticle}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </>
  )
}
