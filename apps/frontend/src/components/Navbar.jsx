
import { Link } from 'react-router-dom'
import { ShoppingBag, Menu } from 'lucide-react'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <nav className="flex items-center justify-between bg-ivory px-6 py-5 md:px-12">
      <Link to="/" className="font-editorial text-3xl font-semibold tracking-wider text-espresso">
        SUAVE
      </Link>

      <div className="hidden items-center gap-10 md:flex">
        <Link to="/" className="text-sm text-espresso hover:text-terracotta">
          Home
        </Link>
        <Link to="/collections" className="text-sm text-espresso hover:text-terracotta">
          Collections
        </Link>
      </div>

      <div className="flex items-center gap-5">
        <Link
          to="/cart"
          aria-label={`Shopping bag with ${cartCount} items`}
          className="relative text-espresso hover:text-terracotta"
        >
          <ShoppingBag size={21} />

          {cartCount > 0 && (
            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] text-ivory">
              {cartCount}
            </span>
          )}
        </Link>

        <button aria-label="Open menu" className="text-espresso md:hidden">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  )
}

export default Navbar