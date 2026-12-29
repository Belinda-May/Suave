
import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import products from '../data/products'
import { useCart } from '../context/CartContext'

function ProductDetails() {
  const { productId } = useParams()

  const product = products.find(
    (item) => item.id === Number(productId)
  )

  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  const { addToCart } = useCart()

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center">
        <h1 className="font-editorial text-5xl text-espresso">
          Product not found
        </h1>

        <p className="mt-4 text-espresso/70">
          Sorry, we couldn't find the product you're looking for.
        </p>

        <Link
          to="/collections"
          className="mt-8 bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-ivory hover:bg-terracotta"
        >
          Browse Collections
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-ivory px-6 py-16 md:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-10">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-espresso/60 hover:text-terracotta"
          >
            <ArrowLeft size={15} />
            Back to collections
          </Link>
        </div>

        {/* Product Information */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

          {/* Product Image */}
          <div className="aspect-[3/4] overflow-hidden bg-sand">

            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-editorial text-5xl text-espresso">
                  SUAVE
                </p>

                <p className="mt-3 text-xs tracking-[0.3em] text-espresso/50">
                  PRODUCT IMAGE COMING SOON
                </p>
              </div>
            )}

          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">

            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
              {product.category}
            </p>

            <h1 className="font-editorial text-5xl text-espresso md:text-6xl">
              {product.name}
            </h1>

            <p className="mt-6 text-xl text-espresso">
              KSh {product.price.toLocaleString('en-KE')}
            </p>

            <p className="mt-8 max-w-lg text-sm leading-8 text-espresso/70">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mt-10">

              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-espresso">
                  Select Size
                </p>

                <p className="text-xs text-espresso/50">
                  Available sizes
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 w-12 border text-sm transition ${
                      selectedSize === size
                        ? 'border-espresso bg-espresso text-ivory'
                        : 'border-sand text-espresso hover:border-espresso'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

            </div>

            {/* Quantity */}
            <div className="mt-10">

              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-espresso">
                Quantity
              </p>

              <div className="flex w-fit items-center border border-sand">

                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="px-5 py-3 text-espresso hover:bg-sand"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="min-w-10 text-center text-sm">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
                  disabled={quantity >= product.stock}
                  className="px-5 py-3 text-espresso hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  +
                </button>

              </div>
            </div>

            {/* Stock Information */}
            <p className="mt-6 text-xs text-espresso/60">
              {product.stock > 0
                ? `${product.stock} items available`
                : 'Currently out of stock'}
            </p>

            {/* Add to Shopping Bag */}
            <button
              type="button"
              disabled={!selectedSize || product.stock < 1}
              onClick={() => {
                addToCart(product, selectedSize, quantity)
                alert(`${product.name} has been added to your shopping bag!`)
              }}
              className="mt-8 flex w-full items-center justify-center gap-3 bg-espresso px-8 py-5 text-xs uppercase tracking-widest text-ivory transition hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingBag size={18} />
              Add to Shopping Bag
            </button>

            <p className="mt-5 text-center text-xs text-espresso/50">
              Thoughtfully curated. Made to be remembered.
            </p>

          </div>

        </div>

      </div>

    </main>
  )
}

export default ProductDetails
