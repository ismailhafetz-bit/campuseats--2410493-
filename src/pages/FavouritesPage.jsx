import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useFavourites } from '../hooks/useFavourites.js'
import { useAuth } from '../hooks/useAuth.js'
import { subscribeToMenu } from '../services/vendors.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import MenuList from '../components/MenuList.jsx'

function FavouritesPage() {
  const { vendors, loading: vendorsLoading, error: vendorsError, reload } = useVendors()
  const { favouriteIds, loading: favLoading, error: favError } = useFavourites()
  const { user } = useAuth()
  const [menusByVendor, setMenusByVendor] = useState({})

  useEffect(() => {
    if (!user || vendors.length === 0) return
    const unsubscribes = vendors.map((vendor) =>
      subscribeToMenu(
        vendor.id,
        (items) => {
          setMenusByVendor((prev) => ({
            ...prev,
            [vendor.id]: items.map((item) => ({ ...item, vendorName: vendor.name })),
          }))
        },
        () => {}
      )
    )
    return () => {
      unsubscribes.forEach((unsub) => unsub())
    }
  }, [user, vendors])

  if (vendorsLoading || favLoading) return <Loading />
  if (vendorsError || favError) {
    return <ErrorMessage message={vendorsError || favError} onRetry={reload} />
  }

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

  const allItems = Object.values(menusByVendor).flat()
  const favouriteItems = allItems.filter((item) => favouriteIds.includes(item.id))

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