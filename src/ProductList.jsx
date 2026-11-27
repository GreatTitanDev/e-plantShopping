import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from './CartSlice'
import { plantsArray } from './plantData'

export default function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const [addedToCart, setAddedToCart] = useState({})

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant))
    setAddedToCart(previous => ({
      ...previous,
      [plant.name]: true
    }))
  }

  return (
    <main className="page-wrap">
      <div className="page-heading">
        <p className="eyebrow">Find your next favorite</p>
        <h1>Plants for your space</h1>
        <p>Browse the collection and choose something to bring home.</p>
      </div>

      {plantsArray.map(category => (
        <section className="plant-category" key={category.category}>
          <div className="category-heading">
            <h2>{category.category}</h2>
            <span>{category.plants.length} plants</span>
          </div>

          <div className="product-grid">
            {category.plants.map(plant => {
              const alreadyAdded = addedToCart[plant.name] ||
                cartItems.some(item => item.name === plant.name)

              return (
                <article className="product-card" key={plant.name}>
                  <img className="product-image" src={plant.image} alt={plant.name} />
                  <div className="product-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="product-bottom">
                      <strong>{plant.cost}</strong>
                      <button
                        className={alreadyAdded ? 'added-button' : 'small-button'}
                        disabled={alreadyAdded}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {alreadyAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </main>
  )
}
