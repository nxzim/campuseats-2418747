import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

function InnerCartProvider({ storageSuffix, children }) {
  const [cart, setCart] = useLocalStorage(`ce-cart-${storageSuffix}`, [])

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const found = prev.find((line) => line.item.id === item.id)
      if (found) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prev, { item, qty: 1, note: '' }]
    })
  }, [setCart])

  const changeQty = useCallback((itemId, delta) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  const updateNote = useCallback((itemId, note) => {
    setCart((prev) =>
      prev.map((line) =>
        line.item.id === itemId ? { ...line, note } : line
      )
    )
    }, [setCart])
  

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }, [setCart])

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])


  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      updateNote,
      removeFromCart,
      clearCart,
    }
  }, [cart, addToCart, changeQty, updateNote, removeFromCart, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function CartProvider({ children }) {
  const { user } = useAuth()
  const storageSuffix = user ? user.uid : 'guest'

  return (
    <InnerCartProvider key={storageSuffix} storageSuffix={storageSuffix}>
      {children}
    </InnerCartProvider>
  )
}