import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useCart } from '../hooks/useCart.js'
// addition/new code
import { useAuth } from '../hooks/useAuth.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import MenuList from '../components/MenuList.jsx'

function FavouritesPage() {
  const { vendors, loading, error, reload } = useVendors()
  const { favourites } = useCart()
  // addition/new code
  const { user } = useAuth()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  // addition/new code
  if (!user) {
    return (
      <section>
        <h2 className="section-title">Favourite Items</h2>
        <p className="muted">
          <Link to="/login">Log in to save favourites</Link>
        </p>
      </section>
    )
  }

  const favouriteItems = vendors.flatMap((vendor) =>
    vendor.menu.filter((item) => favourites.includes(item.id))
  )

  return (
    <section>
      <h2 className="section-title">Favourite Items</h2>
      {favouriteItems.length === 0 ? (
        <p className="muted">
          You have no favourite items yet. <Link to="/">Browse vendors</Link> to add some.
        </p>
      ) : (
        <MenuList items={favouriteItems} />
      )}
    </section>
  )
}

export default FavouritesPage