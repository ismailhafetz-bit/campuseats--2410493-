import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
// addition/new code
import { useAuth } from '../hooks/useAuth.js'

// addition/new code
function UserStore({ uid, children }) {
  const [cart, setCart] = useLocalStorage(`ce-cart-${uid}`, [])
  const [orders, setOrders] = useLocalStorage(`ce-orders-${uid}`, [])
  const [favourites, setFavourites] = useLocalStorage(`ce-favs-${uid}`, [])

  function addToCart(item) {
    setCart((currentCart) => {
      const existingLine = currentCart.find((line) => line.item.id === item.id)

      if (existingLine) {
        return currentCart.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }

      return [...currentCart, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((currentCart) =>
      currentCart
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((currentCart) =>
      currentCart.filter((line) => line.item.id !== itemId)
    )
  }

  function placeOrder(details) {
    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    const order = {
      ...details,
      items: cart,
      total,
      id: Date.now(),
    }

    setOrders((currentOrders) => [order, ...currentOrders])
    setCart([])
  }

  function toggleFavourite(itemId) {
    setFavourites((currentFavourites) =>
      currentFavourites.includes(itemId)
        ? currentFavourites.filter((id) => id !== itemId)
        : [...currentFavourites, itemId]
    )
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        placeOrder,
        favourites,
        toggleFavourite,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function CartProvider({ children }) {
  // addition/new code
  const { user } = useAuth()

  // addition/new code
  if (!user) {
    return (
      <CartContext.Provider
        value={{
          cart: [],
          orders: [],
          count: 0,
          total: 0,
          addToCart: () => {},
          changeQty: () => {},
          removeFromCart: () => {},
          placeOrder: () => {},
          favourites: [],
          toggleFavourite: () => {},
        }}
      >
        {children}
      </CartContext.Provider>
    )
  }

  // addition/new code
  return (
    <UserStore key={user.uid} uid={user.uid}>
      {children}
    </UserStore>
  )
}