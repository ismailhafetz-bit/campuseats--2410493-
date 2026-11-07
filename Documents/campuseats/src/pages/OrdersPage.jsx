import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  return (
    <section>
      <h2 className="section-title">My Orders</h2>
      {orders.length === 0 ? (
        <p className="muted">You have not placed any orders yet.</p>
      ) : (
        <ul className="order-list">
          {orders.map((order) => (
            <li className="card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Name: {order.name}</p>
              <p>Mahallah: {order.mahallah}</p>
              <p>Pickup time: {order.pickupTime}</p>
              <p>Total: RM {order.total.toFixed(2)}</p>
              <h4>Items</h4>
              <ul>
                {order.items.map((line) => (
                  <li key={line.item.id}>{line.item.name} × {line.qty}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default OrdersPage
