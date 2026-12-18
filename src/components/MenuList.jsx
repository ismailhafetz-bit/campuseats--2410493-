import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useFavourites } from '../hooks/useFavourites.js'

function MenuList({ items = [] }) {
  const { addToCart } = useCart()
  const { favouriteIds, toggleFavourite } = useFavourites()

  const safeItems = Array.isArray(items) ? items : []

  if (safeItems.length === 0) {
    return <p>No items on this menu yet.</p>
  }

  return (
    <div className="menu-grid">
      {safeItems.map((item) => {
        const isFavourite = favouriteIds.includes(item.id)

        return (
          <MenuItemCard
            key={item.id}
            item={item}
            onAdd={addToCart}
            isFavourite={isFavourite}
            onToggleFavourite={toggleFavourite}
          />
        )
      })}
    </div>
  )
}

export default MenuList