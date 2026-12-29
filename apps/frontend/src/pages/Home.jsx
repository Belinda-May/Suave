
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Home() {
  return (
    <main className="bg-ivory">

      {/* Announcement Bar */}
      <div className="bg-espresso px-4 py-3 text-center text-xs tracking-[0.2em] text-ivory">
        CONTEMPORARY AFRICAN FASHION · WORLDWIDE SHIPPING
      </div>

      {/* Hero Section */}
      <section className="grid min-h-[650px] grid-cols-1 md:grid-cols-2">

        <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-terracotta">
              The SUAVE experience
            </p>

            <h1 className="max-w-xl font-editorial text-6xl leading-[1.1] text-espresso md:text-7xl">
              Wear your presence.
            </h1>

            <p className="mt-8 max-w-md text-base leading-8 text-espresso/70">
              Fashion that speaks before you do. Discover thoughtfully
              curated pieces inspired by contemporary African style.
            </p>

            <a
              href="/collections"
              className="mt-10 inline-flex items-center gap-4 bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-ivory transition hover:bg-terracotta"
            >
              Explore Collections
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        <div className="flex min-h-[450px] items-center justify-center bg-sand p-8">
          <div className="text-center">
            <p className="font-editorial text-5xl text-espresso">
              SUAVE
            </p>
            <p className="mt-3 text-xs tracking-[0.3em] text-espresso/50">
              HERO IMAGE COMING SOON
            </p>
          </div>
        </div>

      </section>

      {/* Featured Collections */}
      <section className="px-8 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-terracotta">
                Find your style
              </p>

              <h2 className="font-editorial text-5xl text-espresso md:text-6xl">
                Explore Collections
              </h2>
            </div>

            <a
              href="/collections"
              className="inline-flex items-center gap-2 text-sm text-espresso hover:text-terracotta"
            >
              View all collections <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            <a href="/collections" className="group">
              <div className="flex aspect-[4/5] items-center justify-center bg-sand transition duration-500 group-hover:bg-[#D8C5AE]">
                <span className="font-editorial text-4xl text-espresso">
                  Dresses
                </span>
              </div>
              <p className="mt-5 font-editorial text-2xl text-espresso">
                Dresses
              </p>
            </a>

            <a href="/collections" className="group">
              <div className="flex aspect-[4/5] items-center justify-center bg-[#D8C8B8] transition duration-500 group-hover:bg-[#C9B39E]">
                <span className="font-editorial text-4xl text-espresso">
                  Co-ord Sets
                </span>
              </div>
              <p className="mt-5 font-editorial text-2xl text-espresso">
                Co-ord Sets
              </p>
            </a>

            <a href="/collections" className="group">
              <div className="flex aspect-[4/5] items-center justify-center bg-[#C8BDA5] transition duration-500 group-hover:bg-[#B9AC91]">
                <span className="font-editorial text-4xl text-espresso">
                  Statement Pieces
                </span>
              </div>
              <p className="mt-5 font-editorial text-2xl text-espresso">
                Statement Pieces
              </p>
            </a>

          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-[#EFE7DC] px-8 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-terracotta">
              The pieces everyone loves
            </p>

            <h2 className="font-editorial text-5xl text-espresso md:text-6xl">
              Most wanted
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products
              .filter((product) => product.featured)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>

        </div>
      </section>

      {/* New Arrivals */}
      <section className="px-8 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-terracotta">
                Fresh from SUAVE
              </p>

              <h2 className="font-editorial text-5xl text-espresso md:text-6xl">
                New arrivals
              </h2>
            </div>

            <a
              href="/collections"
              className="inline-flex items-center gap-2 text-sm text-espresso hover:text-terracotta"
            >
              Discover more <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products
              .filter((product) => product.newArrival)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>

        </div>
      </section>

      {/* Brand Story */}
      <section className="grid grid-cols-1 md:grid-cols-2">

        <div className="flex min-h-[450px] items-center justify-center bg-[#D8C8B8] p-12">
          <div className="text-center">
            <p className="font-editorial text-6xl text-espresso">
              SUAVE
            </p>
            <p className="mt-3 text-xs tracking-[0.3em] text-espresso/50">
              OUR STORY
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:px-24">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-terracotta">
            The spirit of SUAVE
          </p>

          <h2 className="font-editorial text-5xl leading-tight text-espresso md:text-6xl">
            More than fashion. A statement.
          </h2>

          <p className="mt-8 max-w-lg text-base leading-8 text-espresso/70">
            SUAVE celebrates the woman who knows who she is and isn't
            afraid to express it. Our collections bring together
            contemporary style, thoughtful details and the beauty
            of African-inspired fashion.
          </p>

          <a
            href="/collections"
            className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-widest text-espresso hover:text-terracotta"
          >
            Discover SUAVE <ArrowRight size={16} />
          </a>
        </div>

      </section>

      {/* Connect With SUAVE */}
      <section className="bg-[#E5D9C8] px-8 py-24 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
          Stay connected
        </p>

        <h2 className="font-editorial text-5xl text-espresso md:text-6xl">
          Stay close to SUAVE.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-espresso/70">
          Discover our latest looks, get in touch and be part of
          the SUAVE experience.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-ivory transition hover:bg-terracotta"
          >
            Follow on Instagram
          </a>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            className="border border-espresso px-8 py-4 text-xs uppercase tracking-widest text-espresso transition hover:bg-espresso hover:text-ivory"
          >
            Chat with us
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-espresso px-8 py-16 text-ivory">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <p className="font-editorial text-4xl tracking-widest">
              SUAVE
            </p>

            <p className="mt-4 max-w-xs text-sm leading-7 text-ivory/60">
              Contemporary African fashion for women who understand
              that style is more than what you wear.
            </p>

            <p className="mt-5 text-xs tracking-[0.2em] text-gold">
              WEAR YOUR PRESENCE.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest">
              Shop
            </h3>

            <div className="flex flex-col gap-4 text-sm text-ivory/60">
              <a href="/" className="hover:text-ivory">Home</a>
              <a href="/collections" className="hover:text-ivory">All Collections</a>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest">
              Customer Care
            </h3>

            <div className="flex flex-col gap-4 text-sm text-ivory/60">
              <a href="https://wa.me/" className="hover:text-ivory">Contact Us</a>
              <a href="#" className="hover:text-ivory">Shipping & Delivery</a>
              <a href="#" className="hover:text-ivory">Returns & Exchanges</a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest">
              Connect With Us
            </h3>

            <div className="flex flex-col gap-4 text-sm text-ivory/60">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ivory"
              >
                Instagram
              </a>

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ivory"
              >
                TikTok
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ivory"
              >
                Facebook
              </a>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-ivory"
              >
                WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/40 md:flex-row">

          <p>© 2027 SUAVE. All rights reserved.</p>

          <p>Designed with intention. Made to be remembered.</p>

        </div>

      </footer>

    </main>
  )
}

export default Home
