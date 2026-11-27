import { Link, useLocation } from 'react-router-dom'
import { Leaf, ShoppingCart } from 'lucide-react'
import { useSelector } from 'react-redux'

export default function Navbar() {
  const items = useSelector(state => state.cart.items)
  const location = useLocation()
  const cartCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <Leaf size={22} />
        <span>Paradise Nursery</span>
      </Link>
      <nav>
        <Link className={location.pathname === '/' ? 'active' : ''} to="/">Home</Link>
        <Link className={location.pathname === '/plants' ? 'active' : ''} to="/plants">Plants</Link>
        <Link className={`cart-link ${location.pathname === '/cart' ? 'active' : ''}`} to="/cart">
          <ShoppingCart size={19} />
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </Link>
      </nav>
    </header>
  )
}
