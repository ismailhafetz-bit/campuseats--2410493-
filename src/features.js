export function toggleFavouriteIds(favouriteIds, itemId) {
  if (favouriteIds.includes(itemId)) {
    return favouriteIds.filter((id) => id !== itemId)
  }
  return [...favouriteIds, itemId]
}
