import { Link } from 'react-router-dom'
import { ShoppingBag, Menu } from 'lucide-react'

function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-ivory px-6 py-5 md:px-12">

      {/* Brand */}
      <Link to="/" className="font-editorial text-3xl font-semibold tracking-wider text-espresso">
        SUAVE
      </Link>

      {/* Desktop navigation */}
      <div className="hidden items-center gap-10 md:flex">
        <Link to="/" className="text-sm text-espresso hover:text-terracotta">
          Home
        </Link>

        <Link to="/collections" className="text-sm text-espresso hover:text-terracotta">
          Collections
        </Link>
      </div>

      {/* Shopping bag and mobile menu */}
      <div className="flex items-center gap-5">
        <button aria-label="Shopping bag" className="text-espresso hover:text-terracotta">
          <ShoppingBag size={21} />
        </button>

        <button aria-label="Open menu" className="text-espresso md:hidden">
          <Menu size={24} />
        </button>
      </div>

    </nav>
  )
}

export default Navbar