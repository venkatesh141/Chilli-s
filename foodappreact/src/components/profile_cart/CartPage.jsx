import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../../services/ApiService';
import { useError } from '../common/ErrorDisplay';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const { ErrorDisplay, showError } = useError();

  const fetchCart = async () => {
    try {
      const res = await ApiService.getCart();
      if (res.statusCode === 200) setCart(res.data);
    } catch (e) {
      showError(e.message);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleIncrement = async (id) => {
    await ApiService.incrementItem(id);
    fetchCart();
  };

  const handleDecrement = async (id) => {
    await ApiService.decrementItem(id);
    fetchCart();
  };

  const handleRemove = async (id) => {
    await ApiService.removeItem(id);
    fetchCart();
  };

  const handleCheckout = async () => {
    const res = await ApiService.placeOrder();
    if (res.statusCode === 200) {
      setMessage(res.message);
      setTimeout(() => {
        navigate('/my-order-history');
      }, 3000);
    }
  };

  if (!cart || cart.cartItems.length === 0) {
    return (
      <div style={emptyWrap}>
        <div style={emptyCard}>
          <h2>Your cart is empty</h2>
          <p>Add something tasty 🍕</p>
          <button style={primaryBtn} onClick={() => navigate('/menu')}>
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={page}>
      <ErrorDisplay />

      <h1 style={{ textAlign: 'center', marginBottom: 32 }}>
        Your Shopping Cart
      </h1>

      {message && <div style={successMsg}>{message}</div>}

      {cart.cartItems.map(item => (
        <div key={item.id} style={cartCard}>
          <img src={item.menu.imageUrl} alt={item.menu.name} style={img} />

          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: 6 }}>{item.menu.name}</h3>
            <p style={{ opacity: .7 }}>{item.menu.description}</p>

            <div style={qtyRow}>
              <span style={{ fontWeight: 700 }}>
                ${item.pricePerUnit.toFixed(2)}
              </span>

              <div style={qtyBox}>
                <button
                  style={qtyBtn}
                  disabled={item.quantity <= 1}
                  onClick={() => handleDecrement(item.menu.id)}
                >−</button>

                <span style={{ fontWeight: 700 }}>{item.quantity}</span>

                <button
                  style={qtyBtn}
                  onClick={() => handleIncrement(item.menu.id)}
                >+</button>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={price}>${item.subtotal.toFixed(2)}</div>
            <button style={dangerBtn} onClick={() => handleRemove(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <div style={summaryCard}>
        <div style={row}>
          <span>Subtotal</span>
          <span>${cart.totalAmount.toFixed(2)}</span>
        </div>
        <div style={{ ...row, fontWeight: 800 }}>
          <span>Total</span>
          <span>${cart.totalAmount.toFixed(2)}</span>
        </div>

        <button style={checkoutBtn} onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

/* ---------- styles ---------- */

const page = {
  minHeight: '100vh',
  padding: 24,
  background: 'linear-gradient(135deg,#fdfbfb,#ebedee)'
};

const cartCard = {
  display: 'flex',
  gap: 20,
  padding: 22,
  marginBottom: 20,
  borderRadius: 24,
  background: '#fff',
  boxShadow: '0 20px 50px rgba(0,0,0,.15)'
};

const img = {
  width: 120,
  height: 120,
  borderRadius: 18,
  objectFit: 'cover'
};

const qtyRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 14
};

const qtyBox = {
  display: 'flex',
  alignItems: 'center',
  gap: 10
};

const qtyBtn = {
  width: 32,
  height: 32,
  borderRadius: 10,
  border: 'none',
  background: '#6366f1',
  color: '#fff',
  fontWeight: 700,
  cursor: 'pointer'
};

const price = {
  fontSize: 18,
  fontWeight: 800,
  marginBottom: 10
};

const dangerBtn = {
  padding: '6px 14px',
  borderRadius: 12,
  border: 'none',
  background: '#ef4444',
  color: '#fff',
  fontWeight: 600,
  cursor: 'pointer'
};

const summaryCard = {
  maxWidth: 420,
  marginLeft: 'auto',
  padding: 24,
  borderRadius: 24,
  background: 'linear-gradient(135deg,#c3ecff,#e7d9ff)',
  boxShadow: '0 20px 45px rgba(0,0,0,.15)'
};

const row = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: 10
};

const checkoutBtn = {
  width: '100%',
  marginTop: 18,
  padding: 14,
  borderRadius: 28,
  border: 'none',
  fontWeight: 800,
  fontSize: 16,
  color: '#fff',
  background: 'linear-gradient(135deg,#667eea,#764ba2)',
  cursor: 'pointer'
};

const emptyWrap = {
  minHeight: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'linear-gradient(135deg,#a1c4fd,#c2e9fb)'
};

const emptyCard = {
  padding: 32,
  borderRadius: 24,
  background: '#fff',
  textAlign: 'center',
  boxShadow: '0 20px 50px rgba(0,0,0,.2)'
};

const primaryBtn = {
  marginTop: 16,
  padding: '10px 22px',
  borderRadius: 22,
  border: 'none',
  fontWeight: 700,
  color: '#fff',
  background: 'linear-gradient(135deg,#667eea,#764ba2)'
};

const successMsg = {
  background: 'linear-gradient(135deg,#d4fc79,#96e6a1)',
  padding: 12,
  borderRadius: 12,
  marginBottom: 20,
  fontWeight: 700
};

export default CartPage;
