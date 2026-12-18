import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

function UserStore({ uid, children }) {
  const [cart, setCart] = useLocalStorage(`ce-cart-${uid}`, [])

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

  function clearCart() {
    setCart([])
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
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function CartProvider({ children }) {
  const { user } = useAuth()

  if (!user) {
    return (
      <CartContext.Provider
        value={{
          cart: [],
          count: 0,
          total: 0,
          addToCart: () => {},
          changeQty: () => {},
          removeFromCart: () => {},
          clearCart: () => {},
        }}
      >
        {children}
      </CartContext.Provider>
    )
  }

  return (
    <UserStore key={user.uid} uid={user.uid}>
      {children}
    </UserStore>
  )
}