import { useState } from 'react'
import useStore from '../../store/useStore'

function OrderConfirmation({ onClose }) {
  return (
    <div className="scale-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '48px', textAlign: 'center' }}>
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: 'rgba(201,168,76,0.1)',
        border: '2px solid #C9A84C',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
      }}>
        <svg width="36" height="36" viewBox="0 0 50 50">
          <path
            className="check-path"
            d="M10 25 L20 35 L40 15"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '28px', fontWeight: 600, marginBottom: '12px' }}>
        Order Confirmed
      </h2>
      <p style={{ color: '#A0A0B8', fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.7, marginBottom: '8px', maxWidth: '320px' }}>
        Thank you for shopping at MAISON ÉLITE. Your order has been received and is being prepared with care.
      </p>
      <p style={{ color: '#C9A84C', fontFamily: 'Inter, sans-serif', fontSize: '12px', marginBottom: '36px', letterSpacing: '0.08em' }}>
        A confirmation will be sent to your email.
      </p>
      <button
        onClick={onClose}
        style={{
          padding: '13px 36px',
          background: 'linear-gradient(135deg, #C9A84C, #E8C87A)',
          border: 'none',
          borderRadius: '6px',
          color: '#1a1a2e',
          fontSize: '12px',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        Continue Shopping
      </button>
    </div>
  )
}

export default function CheckoutModal() {
  const checkoutOpen = useStore(s => s.checkoutOpen)
  const setCheckoutOpen = useStore(s => s.setCheckoutOpen)
  const cart = useStore(s => s.cart)
  const clearCart = useStore(s => s.clearCart)
  const orderConfirmed = useStore(s => s.orderConfirmed)
  const setOrderConfirmed = useStore(s => s.setOrderConfirmed)

  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', card: '', expiry: '', cvv: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const total = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0)

  if (!checkoutOpen) return null

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (form.card.replace(/\s/g, '').length < 16) e.card = '16-digit card number required'
    if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = 'MM/YY format'
    if (form.cvv.length < 3) e.cvv = '3 digits'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOrderConfirmed(true)
      clearCart()
    }, 1200)
  }

  const handleClose = () => {
    setCheckoutOpen(false)
    setOrderConfirmed(false)
    setForm({ name: '', email: '', address: '', city: '', card: '', expiry: '', cvv: '' })
    setErrors({})
  }

  const Field = ({ label, name, placeholder, type = 'text', half = false }) => (
    <div style={{ gridColumn: half ? 'span 1' : 'span 2' }}>
      <label style={{ display: 'block', fontSize: '10px', fontFamily: 'Inter, sans-serif', color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={form[name]}
        onChange={e => {
          let val = e.target.value
          if (name === 'card') val = val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
          if (name === 'expiry') {
            val = val.replace(/\D/g, '').slice(0, 4)
            if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2)
          }
          if (name === 'cvv') val = val.replace(/\D/g, '').slice(0, 4)
          setForm(f => ({ ...f, [name]: val }))
          if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }))
        }}
        style={{
          width: '100%',
          padding: '10px 12px',
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${errors[name] ? '#ff6666' : 'rgba(255,255,255,0.12)'}`,
          borderRadius: '6px',
          color: '#FAF7F2',
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          outline: 'none',
          transition: 'border-color 0.2s',
          boxSizing: 'border-box',
        }}
        onFocus={e => { if (!errors[name]) e.target.style.borderColor = 'rgba(201,168,76,0.5)' }}
        onBlur={e => { if (!errors[name]) e.target.style.borderColor = 'rgba(255,255,255,0.12)' }}
      />
      {errors[name] && <p style={{ color: '#ff6666', fontSize: '10px', fontFamily: 'Inter, sans-serif', marginTop: '3px' }}>{errors[name]}</p>}
    </div>
  )

  return (
    <div
      className="fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 250,
        background: 'rgba(8,8,18,0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(20px)',
        padding: '24px',
      }}
    >
      <div
        className="scale-in"
        style={{
          background: '#13132a',
          border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '860px',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Modal header */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', border: '1.5px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#C9A84C', fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>M</div>
            <span style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '17px', fontWeight: 600 }}>MAISON ÉLITE — Checkout</span>
          </div>
          <button onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '22px' }}>×</button>
        </div>

        {orderConfirmed ? (
          <OrderConfirmation onClose={handleClose} />
        ) : (
          <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
            {/* Form */}
            <form onSubmit={handleSubmit} style={{ flex: 1, overflowY: 'auto', padding: '28px 28px 24px' }}>
              <section style={{ marginBottom: '28px' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '15px', fontWeight: 500, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(201,168,76,0.2)', border: '1px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#C9A84C', fontFamily: 'Inter, sans-serif' }}>1</span>
                  Contact Details
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <Field label="Full Name" name="name" placeholder="Jane Austen" />
                  <Field label="Email Address" name="email" placeholder="jane@example.com" type="email" />
                </div>
              </section>

              <section style={{ marginBottom: '28px' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '15px', fontWeight: 500, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(201,168,76,0.2)', border: '1px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#C9A84C', fontFamily: 'Inter, sans-serif' }}>2</span>
                  Shipping Address
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <Field label="Street Address" name="address" placeholder="123 Mayfair Road" />
                  <Field label="City" name="city" placeholder="London" half />
                </div>
              </section>

              <section style={{ marginBottom: '28px' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF7F2', fontSize: '15px', fontWeight: 500, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(201,168,76,0.2)', border: '1px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#C9A84C', fontFamily: 'Inter, sans-serif' }}>3</span>
                  Payment
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <Field label="Card Number" name="card" placeholder="1234 5678 9012 3456" />
                  <Field label="Expiry" name="expiry" placeholder="MM/YY" half />
                  <Field label="CVV" name="cvv" placeholder="123" half />
                </div>
              </section>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: loading ? 'rgba(201,168,76,0.5)' : 'linear-gradient(135deg, #C9A84C, #E8C87A)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#1a1a2e',
                  fontSize: '12px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                {loading ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 0.8s linear infinite' }}>
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Processing...
                  </>
                ) : `Place Order — $${total}`}
              </button>
            </form>

            {/* Order Summary */}
            <div style={{
              width: '260px',
              borderLeft: '1px solid rgba(255,255,255,0.07)',
              padding: '28px 20px',
              flexShrink: 0,
              overflowY: 'auto',
            }}>
              <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 600, color: '#888', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Order Summary
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {cart.map(({ product, qty }) => (
                  <div key={product.id} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '36px', height: '44px', borderRadius: '5px', background: product.color, border: '1px solid rgba(255,255,255,0.1)', flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ color: '#D0C8C0', fontFamily: 'Inter, sans-serif', fontSize: '11px', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</p>
                      <p style={{ color: '#666', fontFamily: 'Inter, sans-serif', fontSize: '10px', margin: '2px 0 0' }}>Qty: {qty}</p>
                    </div>
                    <span style={{ color: '#C9A84C', fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, flexShrink: 0 }}>${product.price * qty}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: '#888', fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>Subtotal</span>
                  <span style={{ color: '#FAF7F2', fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>${total}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#888', fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>Shipping</span>
                  <span style={{ color: '#4CAF50', fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Free</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#FAF7F2', fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>Total</span>
                  <span style={{ fontFamily: 'Playfair Display, serif', color: '#C9A84C', fontSize: '16px', fontWeight: 600 }}>${total}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
