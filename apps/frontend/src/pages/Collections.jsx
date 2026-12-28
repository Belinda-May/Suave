import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Collections() {
  return (
    <main className="min-h-screen bg-ivory px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-terracotta">
            Explore SUAVE
          </p>

          <h1 className="font-editorial text-6xl text-espresso">
            Our Collections
          </h1>

          <p className="mt-6 max-w-xl text-espresso/70">
            Discover thoughtfully curated pieces designed to make every
            appearance unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </main>
  )
}

export default Collections