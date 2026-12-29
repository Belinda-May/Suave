
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, MapPin, ShoppingBag, Smartphone } from 'lucide-react'
import { useCart } from '../context/CartContext'

function Checkout() {
  const { cartItems, cartTotal } = useCart()

  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    email: '',
    county: '',
    town: '',
    estate: '',
    address: '',
    instructions: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setCustomer((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleCheckout = (event) => {
    event.preventDefault()

    alert(
      'Your delivery details have been validated! M-Pesa payment integration is coming next.'
    )
  }

  return (
    <main className="min-h-screen bg-ivory px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
          SUAVE / Your Order
        </p>

        <h1 className="font-editorial text-5xl text-espresso md:text-6xl">
          Checkout
        </h1>

        <p className="mt-5 text-espresso/70">
          Almost yours. Let's arrange delivery.
        </p>

        {cartItems.length === 0 ? (
          <div className="mt-12 bg-[#EFE7DC] p-10 text-center">
            <ShoppingBag size={35} className="mx-auto text-terracotta" />

            <h2 className="mt-5 font-editorial text-3xl text-espresso">
              Your shopping bag is empty.
            </h2>

            <Link
              to="/collections"
              className="mt-6 inline-flex items-center gap-2 bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-ivory hover:bg-terracotta"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleCheckout}
            className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]"
          >

            {/* Delivery Information */}

            <section>
              <div className="mb-8 flex items-center gap-3">
                <MapPin size={20} className="text-terracotta" />

                <h2 className="font-editorial text-3xl text-espresso">
                  Delivery Information
                </h2>
              </div>

              <div className="space-y-6">

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={customer.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                      M-Pesa Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={customer.phone}
                      onChange={handleChange}
                      required
                      pattern="^(?:\+254|254|0)?[17][0-9]{8}$"
                      title="Enter a valid Kenyan phone number"
                      placeholder="07XX XXX XXX"
                      className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                      Email Address (Optional)
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={customer.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                    County
                  </label>

                  <input
                    type="text"
                    name="county"
                    value={customer.county}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Nairobi"
                    className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                      Town
                    </label>

                    <input
                      type="text"
                      name="town"
                      value={customer.town}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Westlands"
                      className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                      Estate / Area
                    </label>

                    <input
                      type="text"
                      name="estate"
                      value={customer.estate}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Kilimani"
                      className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                    Building / Street Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    value={customer.address}
                    onChange={handleChange}
                    required
                    placeholder="Building name, street or landmark"
                    className="w-full border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-espresso">
                    Delivery Instructions (Optional)
                  </label>

                  <textarea
                    name="instructions"
                    value={customer.instructions}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Anything the delivery person should know?"
                    className="w-full resize-none border border-sand bg-transparent px-4 py-4 text-sm outline-none focus:border-terracotta"
                  />
                </div>

              </div>
            </section>

            {/* Order Summary */}

            <aside className="h-fit bg-[#EFE7DC] p-8">
              <h2 className="font-editorial text-3xl text-espresso">
                Your Order
              </h2>

              <div className="mt-8 space-y-5">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-espresso">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-espresso/60">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm text-espresso">
                      KSh {(item.price * item.quantity).toLocaleString('en-KE')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-between border-t border-espresso/15 pt-6">
                <span className="text-sm text-espresso/60">
                  Subtotal
                </span>

                <span className="font-semibold text-espresso">
                  KSh {cartTotal.toLocaleString('en-KE')}
                </span>
              </div>

              <div className="mt-5 flex justify-between">
                <span className="text-sm text-espresso/60">
                  Delivery
                </span>

                <span className="text-sm text-espresso/60">
                  Calculated separately
                </span>
              </div>

              <div className="mt-8 border-t border-espresso/15 pt-6">
                <div className="flex items-center gap-3">
                  <Smartphone size={20} className="text-terracotta" />

                  <h3 className="font-editorial text-2xl text-espresso">
                    Payment Method
                  </h3>
                </div>

                <div className="mt-5 flex items-center gap-3 border border-espresso/20 bg-ivory p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-ivory">
                    <Smartphone size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-espresso">
                      M-Pesa
                    </p>

                    <p className="mt-1 text-xs text-espresso/60">
                      Secure mobile payment
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs leading-6 text-espresso/60">
                You will receive an M-Pesa payment prompt when payment
                integration is activated. Your order will only be confirmed
                after successful payment verification.
              </p>

              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center bg-espresso px-6 py-5 text-xs uppercase tracking-widest text-ivory transition hover:bg-terracotta"
              >
                Continue to M-Pesa Payment
              </button>

              <Link
                to="/cart"
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-espresso hover:text-terracotta"
              >
                <ArrowLeft size={14} />
                Return to Shopping Bag
              </Link>

            </aside>

          </form>
        )}
      </div>
    </main>
  )
}

export default Checkout
