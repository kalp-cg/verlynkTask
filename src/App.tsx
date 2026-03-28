import { useEffect } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { useShallow } from 'zustand/react/shallow'
import { ArticleDetailsModal } from './components/ArticleDetailsModal'
import { SearchBar } from './components/SearchBar'
import { FavoritesPage } from './pages/FavoritesPage'
import { HomePage } from './pages/HomePage'
import { useNewsStore } from './store/newsStore'

function App() {
  const {
    selectedArticle,
    favorites,
    isLoading,
    error,
    lastUpdated,
    fetchAllCategories,
    searchArticles,
    clearSearch,
    closeArticleDetails,
    toggleFavorite,
    clearError,
  } = useNewsStore(
    useShallow((state) => ({
      selectedArticle: state.selectedArticle,
      favorites: state.favorites,
      isLoading: state.isLoading,
      error: state.error,
      lastUpdated: state.lastUpdated,
      fetchAllCategories: state.fetchAllCategories,
      searchArticles: state.searchArticles,
      clearSearch: state.clearSearch,
      closeArticleDetails: state.closeArticleDetails,
      toggleFavorite: state.toggleFavorite,
      clearError: state.clearError,
    })),
  )

  useEffect(() => {
    void fetchAllCategories()
  }, [fetchAllCategories])

  const currentHour = new Date().getHours()
  const greeting =
    currentHour < 12
      ? 'Good morning'
      : currentHour < 18
        ? 'Good afternoon'
        : 'Good evening'

  const favoriteIds = new Set(favorites.map((article) => article.id))

  return (
    <div className="app-shell">
      <header className="hero-header">
        <p className="eyebrow">Realtime Aggregator</p>
        <h1>PulseDesk News Monitor</h1>
        <p>
          Explore live headlines by category, search by keyword, and save your
          must-read stories.
        </p>
        <p className="human-note">
          {greeting}. Track what matters without the noise.
        </p>

        <div className="hero-meta" aria-label="Dashboard highlights">
          <span>3 curated categories</span>
          <span>{favorites.length} favorites saved</span>
          <span>Live keyword search</span>
        </div>

        <SearchBar
          isLoading={isLoading}
          onSearch={searchArticles}
          onClear={clearSearch}
        />

        <nav className="nav-tabs" aria-label="Primary navigation">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/favorites">Favorites ({favorites.length})</NavLink>
        </nav>

        {lastUpdated ? (
          <p className="timestamp">
            Last updated: {new Date(lastUpdated).toLocaleString()}
          </p>
        ) : null}
      </header>

      {error ? (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" onClick={clearError}>
            Dismiss
          </button>
        </div>
      ) : null}

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>

      <ArticleDetailsModal
        article={selectedArticle}
        onClose={closeArticleDetails}
        isFavorite={selectedArticle ? favoriteIds.has(selectedArticle.id) : false}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  )
}

export default App
