import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' })
  const [confirmation, setConfirmation] = useState(null)

  useEffect(() => {
    api.get('/api/products').then(res => setProducts(res.data)).catch(() => {})
  }, [])

  const addToCart = (p) => {
    setCart(prev => {
      const exists = prev.find(i => i.product === p._id)
      if (exists) return prev.map(i => i.product === p._id ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { product: p._id, name: p.name, price: p.price, quantity: 1 }]
    })
  }

  const checkout = async (e) => {
    e?.preventDefault()
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0)
    try {
      const res = await api.post('/api/orders', { items: cart, customer, total })
      setConfirmation(res.data)
      setCart([])
      setShowCheckout(false)
    } catch (err) {
      alert('Failed to place order')
    }
  }

  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => (
          <div key={p._id} className="card">
            {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to cart</button>
          </div>
        ))}
      </div>

      <aside>
        <h3>Cart</h3>
        {cart.map(i => (
          <div key={i.product}>{i.name} x{i.quantity}</div>
        ))}
        {cart.length > 0 && !showCheckout && <button onClick={() => setShowCheckout(true)}>Checkout</button>}

        {showCheckout && (
          <form onSubmit={checkout} style={{ marginTop: 8 }}>
            <h4>Customer details</h4>
            <input required placeholder="Name" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} />
            <input required placeholder="Phone" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} />
            <input required placeholder="Address" value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} />
            <button type="submit">Place order</button>
            <button type="button" onClick={() => setShowCheckout(false)}>Cancel</button>
          </form>
        )}

        {confirmation && (
          <div style={{ marginTop: 12 }}>
            <h4>Order Confirmed</h4>
            <div>Order ID: {confirmation._id}</div>
            <div>Thank you, {confirmation.customer?.name}</div>
          </div>
        )}
      </aside>
    </div>
  )
}
