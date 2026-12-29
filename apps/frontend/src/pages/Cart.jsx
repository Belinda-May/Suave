
import { Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart()

  return (
    <main className="min-h-screen bg-ivory px-6 py-16 md:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-12">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
            SUAVE / Your Selection
          </p>

          <h1 className="font-editorial text-5xl text-espresso md:text-6xl">
            Your Shopping Bag
          </h1>

          <p className="mt-5 text-sm text-espresso/60">
            Review your selected pieces before proceeding to checkout.
          </p>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center bg-[#EFE7DC] px-6 text-center">

            <ShoppingBag size={40} className="text-terracotta" />

            <h2 className="mt-6 font-editorial text-3xl text-espresso">
              Your bag is waiting.
            </h2>

            <p className="mt-3 text-sm text-espresso/60">
              You haven't added anything to your bag yet.
            </p>

            <Link
              to="/collections"
              className="mt-8 inline-flex items-center gap-3 bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-ivory transition hover:bg-terracotta"
            >
              Explore Collections
              <ArrowLeft size={15} />
            </Link>

          </div>
        ) : (

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">

            {/* Cart Items */}
            <div>

              <div className="mb-6 hidden grid-cols-[1fr_auto_auto] gap-6 border-b border-sand pb-4 text-xs uppercase tracking-widest text-espresso/50 md:grid">
                <p>Product</p>
                <p>Quantity</p>
                <p>Total</p>
              </div>

              <div className="space-y-8">

                {cartItems.map((item) => (

                  <div
                    key={`${item.id}-${item.size}`}
                    className="grid grid-cols-1 gap-6 border-b border-sand pb-8 md:grid-cols-[1fr_auto_auto] md:items-center"
                  >

                    {/* Product Information */}
                    <div className="flex gap-5">

                      <div className="h-36 w-28 shrink-0 overflow-hidden bg-sand">

                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <span className="font-editorial text-xl text-espresso">
                              SUAVE
                            </span>
                          </div>
                        )}

                      </div>

                      <div className="flex flex-col justify-center">

                        <p className="text-xs uppercase tracking-widest text-terracotta">
                          {item.category}
                        </p>

                        <h2 className="mt-2 font-editorial text-2xl text-espresso">
                          {item.name}
                        </h2>

                        <p className="mt-2 text-sm text-espresso/60">
                          Size: {item.size}
                        </p>

                        <p className="mt-2 text-sm text-espresso">
                          KSh {item.price.toLocaleString('en-KE')}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="mt-4 flex w-fit items-center gap-2 text-xs text-terracotta hover:text-espresso"
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>

                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4">

                      <span className="text-xs uppercase tracking-widest text-espresso/50 md:hidden">
                        Quantity
                      </span>

                      <div className="flex w-fit items-center border border-sand">

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.size,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="px-4 py-2 text-espresso hover:bg-sand disabled:opacity-30"
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>

                        <span className="min-w-8 text-center text-sm">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.size,
                              item.quantity + 1
                            )
                          }
                          disabled={item.quantity >= item.stock}
                          className="px-4 py-2 text-espresso hover:bg-sand disabled:opacity-30"
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>

                      </div>

                    </div>

                    {/* Item Total */}
                    <div className="flex items-center gap-3 md:justify-end">

                      <span className="text-xs uppercase tracking-widest text-espresso/50 md:hidden">
                        Total
                      </span>

                      <p className="text-sm font-semibold text-espresso">
                        KSh {(item.price * item.quantity).toLocaleString('en-KE')}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              <Link
                to="/collections"
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-espresso hover:text-terracotta"
              >
                <ArrowLeft size={15} />
                Continue Shopping
              </Link>

            </div>

            {/* Order Summary */}
            <aside className="h-fit bg-[#EFE7DC] p-8">

              <h2 className="font-editorial text-3xl text-espresso">
                Order Summary
              </h2>

              <div className="mt-8 flex justify-between border-b border-espresso/15 pb-5 text-sm">

                <span className="text-espresso/60">
                  Subtotal
                </span>

                <span className="font-semibold text-espresso">
                  KSh {cartTotal.toLocaleString('en-KE')}
                </span>

              </div>

              <div className="mt-5 flex justify-between text-sm">

                <span className="text-espresso/60">
                  Shipping
                </span>

                <span className="text-espresso/60">
                  Calculated at checkout
                </span>

              </div>

              <div className="mt-8 flex justify-between border-t border-espresso/15 pt-6">

                <span className="font-semibold text-espresso">
                  Total
                </span>

                <span className="text-lg font-semibold text-espresso">
                  KSh {cartTotal.toLocaleString('en-KE')}
                </span>

              </div>

              <Link
                to="/checkout"
                className="mt-8 flex w-full items-center justify-center bg-espresso px-6 py-5 text-xs uppercase tracking-widest text-ivory transition hover:bg-terracotta"
              >
                Proceed to Checkout
              </Link>

              <p className="mt-5 text-center text-xs leading-6 text-espresso/50">
                Your selected pieces are waiting for you.
              </p>

            </aside>

          </div>

        )}

      </div>

    </main>
  )
}

export default Cart
