import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handlePlaceOrder(details) {
    setError('')
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return (
      <section className="card">
        <h2 className="section-title">Your cart</h2>
        <p className="muted">Your cart is empty.</p>
        <p><Link to="/">Browse vendors</Link></p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>
      <ul className="cart-list">
        {cart.map(({ item, qty }) => (
          <li key={item.id} className="card cart-row">
            <div>
              <p className="cart-name">{item.name}</p>
              <p className="muted">{item.vendorName} · RM {item.price.toFixed(2)}</p>
            </div>
            <div className="cart-controls">
              <button type="button" onClick={() => changeQty(item.id, -1)}>-</button>
              <span>{qty}</span>
              <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
              <button type="button" className="link danger" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="price">Total: RM {total.toFixed(2)}</p>
      {error && <p className="field-error" role="alert">{error}</p>}
      <CheckoutForm defaultName={user?.displayName ?? ''} onPlaceOrder={handlePlaceOrder} />
    </section>
  )
}

export default CartPage