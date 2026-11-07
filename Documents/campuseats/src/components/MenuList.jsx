
import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'

function MenuList({ items = [] }) {
  const cartContext = useCart()

  const addToCart = cartContext.addToCart
  const toggleFavourite = cartContext.toggleFavourite

  const favourites = Array.isArray(cartContext.favourites)
    ? cartContext.favourites
    : []

  const safeItems = Array.isArray(items) ? items : []

  if (safeItems.length === 0) {
    return <p>No items on this menu yet.</p>
  }

  return (
    <div className="menu-grid">
      {safeItems.map((item) => {
        const isFavourite = favourites.includes(item.id)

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
