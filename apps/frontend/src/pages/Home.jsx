
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

function Home() {
  return (
    <main className="min-h-screen bg-ivory text-espresso">

      {/* Announcement Bar */}
      <div className="bg-espresso py-2 text-center text-xs tracking-[0.2em] text-ivory">
        CONTEMPORARY AFRICAN FASHION . WORLDWIDE SHIPPING
      </div>

      {/* Hero Section */}
      <section className="grid min-h-[650px] md:grid-cols-2">

        <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:px-24">

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 text-xs uppercase tracking-[0.3em] text-terracotta"
          >
            The art of being unforgettable
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-xl font-editorial text-6xl leading-[0.95] md:text-8xl"
          >
            Wear your
            <span className="block italic text-terracotta">
              presence.
            </span>
          </motion.h1>

          <p className="mt-8 max-w-sm text-sm leading-7 text-espresso/70">
            Thoughtfully curated fashion for women who express themselves
            without saying a word.
          </p>

          <a
            href="/collections"
            className="mt-10 flex w-fit items-center gap-4 border-b border-espresso pb-3 text-xs uppercase tracking-[0.2em] transition-colors hover:text-terracotta"
          >
            Discover the collection
            <ArrowRight size={17} />
          </a>

        </div>

        {/* Hero Image Placeholder */}
        <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-[#D9C7B4]">
          <div className="absolute inset-8 border border-ivory/50" />

          <div className="relative text-center">
            <p className="font-editorial text-6xl italic text-espresso/70">
              SUAVE
            </p>

            <p className="mt-3 text-xs uppercase tracking-[0.3em] text-espresso/60">
              The campaign image goes here
            </p>
          </div>
        </div>

      </section>

      {/* Featured Collections */}
      <section id="collections" className="px-8 py-24 md:px-16">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-terracotta">
              Curated for you
            </p>

            <h2 className="font-editorial text-5xl md:text-6xl">
              Explore our world
            </h2>
          </div>

          <a
            href="/collections"
            className="flex items-center gap-3 text-xs uppercase tracking-widest transition-colors hover:text-terracotta"
          >
            View all collections
            <ArrowRight size={17} />
          </a>

        </div>

        <p className="mb-12 max-w-md text-sm leading-7 text-espresso/70">
          Discover pieces that celebrate individuality, craftsmanship
          and contemporary African style.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* Dresses */}
          <a href="/collections" className="group block">

            <div className="flex aspect-[3/4] items-center justify-center bg-[#D9C7B4] transition duration-500 group-hover:bg-[#C8AD96]">
              <span className="font-editorial text-4xl italic text-espresso/60">
                SUAVE
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <h3 className="font-editorial text-3xl">
                Dresses
              </h3>
              <ArrowRight size={19} />
            </div>

          </a>

          {/* Co-ord Sets */}
          <a href="/collections" className="group block">

            <div className="flex aspect-[3/4] items-center justify-center bg-[#B8B29B] transition duration-500 group-hover:bg-[#A49D83]">
              <span className="font-editorial text-4xl italic text-espresso/60">
                SUAVE
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <h3 className="font-editorial text-3xl">
                Co-ord Sets
              </h3>
              <ArrowRight size={19} />
            </div>

          </a>

          {/* Statement Pieces */}
          <a href="/collections" className="group block">

            <div className="flex aspect-[3/4] items-center justify-center bg-[#C9A99A] transition duration-500 group-hover:bg-[#B98E7C]">
              <span className="font-editorial text-4xl italic text-espresso/60">
                SUAVE
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <h3 className="font-editorial text-3xl">
                Statement Pieces
              </h3>
              <ArrowRight size={19} />
            </div>

          </a>

        </div>

      </section>

      {/* Bestsellers */}
      <section className="bg-[#EFE7DC] px-8 py-24 md:px-16">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-terracotta">
              The favourites
            </p>

            <h2 className="font-editorial text-5xl md:text-6xl">
              Most wanted
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-espresso/70">
              Discover the pieces making a statement. Carefully selected
              styles designed to become your wardrobe favourites.
            </p>
          </div>

          <a
            href="/collections"
            className="flex items-center gap-3 text-xs uppercase tracking-widest hover:text-terracotta"
          >
            Shop all
            <ArrowRight size={17} />
          </a>

        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

          {products
            .filter((product) => product.featured)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

        </div>

      </section>

      {/* New Arrivals */}
      <section className="px-8 py-24 md:px-16">

        <div className="mb-12">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-terracotta">
            Just landed
          </p>

          <h2 className="font-editorial text-5xl md:text-6xl">
            New arrivals
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-espresso/70">
            Fresh additions to your wardrobe. Discover the latest
            pieces curated for effortless sophistication.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">

          {products
            .filter((product) => product.newArrival)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

        </div>

      </section>

      {/* Brand Story */}
      <section className="grid bg-espresso text-ivory md:grid-cols-2">

        <div className="flex min-h-[450px] items-center justify-center bg-[#514039]">
          <div className="text-center">
            <p className="font-editorial text-7xl italic text-ivory/80">
              SUAVE
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-ivory/60">
              Style with intention
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:px-24">

          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#C69A70]">
            The SUAVE story
          </p>

          <h2 className="font-editorial text-5xl leading-tight md:text-6xl">
            More than fashion.
            <span className="block italic text-[#C69A70]">
              A statement.
            </span>
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-ivory/70">
            SUAVE is a celebration of individuality, confidence and
            contemporary African style. We curate fashion for women
            who embrace their presence, express their identity and
            make every moment their own.
          </p>

          <a
            href="/collections"
            className="mt-10 flex w-fit items-center gap-4 border-b border-ivory/60 pb-3 text-xs uppercase tracking-[0.2em] transition-colors hover:text-[#C69A70]"
          >
            Discover SUAVE
            <ArrowRight size={17} />
          </a>

        </div>

      </section>


      {/* Connect with SUAVE */}
      <section className="bg-[#E5D9C8] px-8 py-24 text-center md:px-16">

        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
          Let's connect
        </p>

        <h2 className="font-editorial text-5xl md:text-6xl">
          Stay close to SUAVE.
        </h2>

        <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-espresso/70">
          Discover our latest pieces, follow our world of fashion
          and get personal assistance whenever you need it.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="bg-espresso px-9 py-4 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-terracotta"
          >
            Follow us on Instagram
          </a>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            className="border border-espresso px-9 py-4 text-xs uppercase tracking-[0.2em] text-espresso transition-colors hover:bg-espresso hover:text-ivory"
          >
            Chat with us on WhatsApp
          </a>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-espresso px-8 py-12 text-center text-ivory">

        <p className="font-editorial text-4xl tracking-widest">
          SUAVE
        </p>

        <p className="mt-3 text-xs tracking-[0.2em]">
          WEAR YOUR PRESENCE.
        </p>

        <div className="mt-8 flex justify-center gap-8 text-xs text-ivory/70">
          <a href="/" className="hover:text-ivory">Home</a>
          <a href="/collections" className="hover:text-ivory">Collections</a>
        </div>

        <p className="mt-8 text-xs text-ivory/50">
          © 2027 SUAVE. All rights reserved.
        </p>

      </footer>

    </main>
  )
}

export default Home
