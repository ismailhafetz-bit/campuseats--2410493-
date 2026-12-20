import { memo } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function MenuItemCard({ item, onAdd, isFavourite, onToggleFavourite }) {
  const { user } = useAuth()

  return (
    <article className="card menu-card">
      {item.photoUrl
        ? <img className="photo" src={item.photoUrl} alt={item.name} />
        : <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>}
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>

      {user ? (
        <button
          type="button"
          className={isFavourite ? 'btn btn-outline' : 'btn'}
          onClick={() => onToggleFavourite(item.id)}
        >
          {isFavourite ? 'Remove favourite' : 'Add favourite'}
        </button>
      ) : (
        <Link to="/login" className="muted">Log in to save favourites</Link>
      )}

      <button type="button" className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)