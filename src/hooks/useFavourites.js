import { useEffect, useState } from 'react'
import { subscribeToFavourites, addFavourite, removeFavourite } from '../services/favourites.js'
import { useAuth } from './useAuth.js'

export function useFavourites() {
  const { user } = useAuth()
  const [favouriteIds, setFavouriteIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToFavourites(
      user.uid,
      (data) => { setFavouriteIds(data); setLoading(false) },
      (err) => { setError(err.message); setLoading(false) },
    )
    return unsubscribe
  }, [user])

  async function toggleFavourite(itemId) {
    if (!user) return
    if (favouriteIds.includes(itemId)) {
      await removeFavourite(user.uid, itemId)
    } else {
      await addFavourite(user.uid, itemId)
    }
  }

  return {
    favouriteIds: user ? favouriteIds : [],
    loading: user ? loading : false,
    error,
    toggleFavourite,
  }
}