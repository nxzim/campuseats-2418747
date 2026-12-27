import { useNavigate , NavLink } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'



function Header() {
  const { canInstall, install } = useInstallPrompt()
  const { count } = useCart()
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
  await logout()
  navigate('/')
  }
  
  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>
      <nav className="nav">
          {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
          </button>
        )}
        <NavLink to="/" end className="link">Vendors</NavLink>
        {role === 'vendor' && <NavLink to="/dashboard" className="link">Dashboard</NavLink>}
        {role === 'admin' && <NavLink to="/admin" className="link">Admin</NavLink>}
        {role === 'student' && <NavLink to="/become-vendor" className="link">Sell food</NavLink>}
        <NavLink to="/orders" className="link">My Orders</NavLink>
        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        {user ? (
        <>
          <span className="user-name">Hi, {user.displayName || user.email} {role && `(${role})`} </span>
          <button type="button" className="link" onClick={handleLogout}>Log out</button>
        </>
          ) : (
        <NavLink to="/login" className="link">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
