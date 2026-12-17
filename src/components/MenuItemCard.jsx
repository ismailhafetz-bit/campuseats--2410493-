// addition/new code
import { Link } from 'react-router'
// addition/new code
import { useAuth } from '../hooks/useAuth.js'

function MenuItemCard({
  item,
  onAdd,
  isFavourite,
  onToggleFavourite,
}) {
  // addition/new code
  const { user } = useAuth()

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>

      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>

      {/* addition/new code */}
      {user ? (
        <button
          type="button"
          className="btn"
          onClick={() => onToggleFavourite(item.id)}
        >
          {isFavourite ? ' Remove favourite' : ' Add favourite'}
        </button>
      ) : (
        <Link to="/login" className="muted">
          Log in to save favourites
        </Link>
      )}

      <button
        type="button"
        className="btn"
        disabled={!item.available}
        onClick={() => onAdd(item)}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default MenuItemCard