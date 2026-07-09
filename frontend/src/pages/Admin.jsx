import React, { useState, useEffect } from 'react'
import api from '../api'

export default function Admin() {
  const [token, setToken] = useState('')
  const [form, setForm] = useState({ name: '', description: '', price: '', imageUrl: '' })
  const [file, setFile] = useState(null)
  const [orders, setOrders] = useState([])

  useEffect(() => {
    if (!token) return
    // fetch orders when logged in
    api.get('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setOrders(res.data))
      .catch(() => {})
  }, [token])

  const login = async (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    const res = await api.post('/api/auth/login', { email, password })
    setToken(res.data.token)
    alert('Logged in')
  }

  const uploadImage = async () => {
    if (!file) return null
    const fd = new FormData()
    fd.append('image', file)
    const res = await api.post('/api/upload', fd, { headers: { Authorization: `Bearer ${token}` } })
    return res.data.url
  }

  const createProduct = async (e) => {
    e.preventDefault()
    try {
      let imageUrl = form.imageUrl
      if (file) {
        imageUrl = await uploadImage()
      }
      await api.post('/api/products', { ...form, imageUrl }, { headers: { Authorization: `Bearer ${token}` } })
      alert('Product created')
      setForm({ name: '', description: '', price: '', imageUrl: '' })
      setFile(null)
      // refresh orders/products UI can be added
    } catch (err) {
      alert('Failed to create product')
    }
  }

  return (
    <div>
      <h2>Admin</h2>
      <form onSubmit={login}>
        <h3>Login</h3>
        <input name="email" placeholder="email" />
        <input name="password" placeholder="password" type="password" />
        <button type="submit">Login</button>
      </form>

      <form onSubmit={createProduct}>
        <h3>Create Product</h3>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="name" />
        <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="description" />
        <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="price" />
        <input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} placeholder="image URL (or leave blank to upload)" />
        <div>
          <label>Upload image:</label>
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
        </div>
        <button type="submit">Create</button>
      </form>

      {token && (
        <section>
          <h3>Orders</h3>
          {orders.length === 0 && <div>No orders yet</div>}
          {orders.map(o => (
            <div key={o._id} style={{ border: '1px solid #ccc', padding: 8, margin: 6 }}>
              <div><strong>ID:</strong> {o._id}</div>
              <div><strong>Name:</strong> {o.customer?.name}</div>
              <div><strong>Phone:</strong> {o.customer?.phone}</div>
              <div><strong>Address:</strong> {o.customer?.address}</div>
              <div><strong>Total:</strong> ₹{o.total}</div>
              <div><strong>Items:</strong>
                <ul>
                  {o.items.map(i => <li key={i.product}>{i.name} x{i.quantity}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  )
}
