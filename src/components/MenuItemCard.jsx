import { memo } from 'react'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

// A link does not look like .btn on its own, so add what a <button> already has.
const linkAsButton = {
  display: 'block',
  boxSizing: 'border-box',
  marginTop: '0.5rem',
  textAlign: 'center',
  textDecoration: 'none',
  color: '#fff', // .container a would otherwise make the text green
}

// Shown to guests only: both links bring them back to this page after login.
function GuestActions({ available }) {
  const location = useLocation()
  const state = { from: location.pathname }

  return (
    <>
      <Link to="/login" state={state} className="muted">
        Log in to save favourites
      </Link>
      {available ? (
        <Link to="/login" state={state} className="btn" style={linkAsButton}>
          Log in to order
        </Link>
      ) : (
        <button type="button" className="btn" disabled>
          Sold out
        </button>
      )}
    </>
  )
}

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
        <>
          <button
            type="button"
            className={isFavourite ? 'btn btn-outline' : 'btn'}
            onClick={() => onToggleFavourite(item.id)}
          >
            {isFavourite ? 'Remove favourite' : 'Add favourite'}
          </button>
          <button type="button" className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
            {item.available ? 'Add to cart' : 'Sold out'}
          </button>
        </>
      ) : (
        <GuestActions available={item.available} />
      )}
    </article>
  )
}

export default memo(MenuItemCard)