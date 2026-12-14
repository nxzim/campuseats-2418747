import { useCart } from '../hooks/useCart.js'
import { memo } from 'react'

function MenuItemCard({ item }) {
  const { addToCart } = useCart()

  return (
    <article className="card menu-card">

      {item.photoUrl && (
       <img
        src={item.photoUrl}
        alt={item.name}
        className="menu-photo"
        onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        )}

      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button
        className="btn"
        disabled={!item.available}
        onClick={() => addToCart(item)}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)