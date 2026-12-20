import { useEffect, useState } from 'react'
import { subscribeToMenu } from '../services/vendors.js'

export function useAllMenus(vendors, enabled = true) {
  const [menusByVendor, setMenusByVendor] = useState({})
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!enabled || vendors.length === 0) return

    const unsubscribes = vendors.map((vendor) =>
      subscribeToMenu(
        vendor.id,
        (items) => {
          setMenusByVendor((prev) => ({
            ...prev,
            [vendor.id]: items.map((item) => ({ ...item, vendorName: vendor.name, vendorOwnerUid: vendor.ownerUid ?? null })),
          }))
        },
        (err) => setError(err.message)
      )
    )

    return () => unsubscribes.forEach((unsub) => unsub())
  }, [enabled, vendors])

  return { menusByVendor: enabled ? menusByVendor : {}, error }
}
