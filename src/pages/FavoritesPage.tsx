import { FavoritesPanel } from '../components/FavoritesPanel'
import { useShallow } from 'zustand/react/shallow'
import { useNewsStore } from '../store/newsStore'

export function FavoritesPage() {
  const { favorites, selectArticle, toggleFavorite } = useNewsStore(
    useShallow((state) => ({
      favorites: state.favorites,
      selectArticle: state.selectArticle,
      toggleFavorite: state.toggleFavorite,
    })),
  )

  return (
    <FavoritesPanel
      favorites={favorites}
      onOpen={selectArticle}
      onToggleFavorite={toggleFavorite}
    />
  )
}
