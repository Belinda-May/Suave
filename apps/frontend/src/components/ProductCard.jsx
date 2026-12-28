import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group block"
    >
      <div className="aspect-[3/4] overflow-hidden bg-sand">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-espresso/50">
            Product image coming soon
          </div>
        )}
      </div>

      <div className="mt-4">
        <p className="text-xs uppercase tracking-widest text-terracotta">
          {product.category}
        </p>

        <h3 className="mt-2 font-editorial text-2xl text-espresso">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-espresso/80">
          KSh {product.price.toLocaleString('en-KE')}
        </p>
      </div>
    </Link>
  )
}

export default ProductCard