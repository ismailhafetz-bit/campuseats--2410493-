import { useCallback, useEffect, useState } from 'react'
import { subscribeToFavourites, addFavourite, removeFavourite } from '../services/favourites.js'
import { toggleFavouriteIds } from '../features.js'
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

  const toggleFavourite = useCallback(async (itemId) => {
    if (!user) return
    const nextIds = toggleFavouriteIds(favouriteIds, itemId)
    if (nextIds.includes(itemId)) {
      await addFavourite(user.uid, itemId)
    } else {
      await removeFavourite(user.uid, itemId)
    }
  }, [user, favouriteIds])

  return {
    favouriteIds: user ? favouriteIds : [],
    loading: user ? loading : false,
    error,
    toggleFavourite,
  }
}