import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import AboutUs from './AboutUs'
import ProductList from './ProductList'
import CartItem from './CartItem'

function Home() {
  const navigate = useNavigate()

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Welcome to Paradise Nursery</p>
          <h1>Bring a little nature into your home.</h1>
          <p>
            Find houseplants, fragrant herbs, and lovely greens for the spaces
            where you live, work, and relax.
          </p>
          <button className="primary-button" onClick={() => navigate('/plants')}>
            Get Started
          </button>
        </div>
      </section>
      <AboutUs />
    </main>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="*" element={
          <main className="empty-state">
            <h2>Page not found</h2>
            <Link to="/">Return to home</Link>
          </main>
        } />
      </Routes>
      <footer>
        <p>© 2026 Paradise Nursery</p>
        <span>Make room for something green.</span>
      </footer>
    </>
  )
}
