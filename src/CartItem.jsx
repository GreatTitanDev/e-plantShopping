import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Trash2 } from 'lucide-react'
import { removeItem, updateQuantity } from './CartSlice'

export default function CartItem() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cart = useSelector(state => state.cart.items)

  const calculateTotalCost = (item) => {
    const price = parseFloat(item.cost.substring(1))
    return price * item.quantity
  }

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + calculateTotalCost(item), 0)
  }

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0)

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
  }

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
    } else {
      dispatch(removeItem(item.name))
    }
  }

  const handleRemove = (name) => {
    dispatch(removeItem(name))
  }

  const handleCheckoutShopping = () => {
    alert('Coming Soon!')
  }

  return (
    <main className="page-wrap cart-page">
      <div className="page-heading">
        <p className="eyebrow">Your selected plants</p>
        <h1>Shopping Cart</h1>
        <p>{totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      {cart.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-icon">🪴</div>
          <h2>Your cart is empty</h2>
          <p>Take a look through the plants and find one you like.</p>
          <button className="primary-button" onClick={() => navigate('/plants')}>
            Browse Plants
          </button>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {cart.map(item => (
              <article className="cart-card" key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className="cart-product-details">
                  <h3>{item.name}</h3>
                  <p>Price: {item.cost}</p>
                  <div className="quantity-control">
                    <button aria-label={`Decrease ${item.name}`} onClick={() => handleDecrement(item)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button aria-label={`Increase ${item.name}`} onClick={() => handleIncrement(item)}>
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-card-end">
                  <strong>${calculateTotalCost(item).toFixed(2)}</strong>
                  <button className="delete-button" onClick={() => handleRemove(item.name)}>
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-line">
              <span>Items ({totalQuantity})</span>
              <span>${calculateTotalAmount().toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Delivery</span>
              <span>Not included</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>${calculateTotalAmount().toFixed(2)}</strong>
            </div>
            <button className="primary-button checkout-button" onClick={handleCheckoutShopping}>
              Checkout
            </button>
            <button className="text-button" onClick={() => navigate('/plants')}>
              <ArrowLeft size={15} /> Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}
