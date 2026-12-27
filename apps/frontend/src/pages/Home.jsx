import { motion } from 'framer-motion'
import { ShoppingBag, Menu, ArrowRight } from 'lucide-react'

function App() {
  return ( 
    <main className="min-h-screen bg-ivory text-espresso">

      {/*Announcement bar*/}
      <div className="bg-espresso py-2 text-center text-xs tracking-[0.2em] text-ivory">
        CONTEMPORARY AFRICAN FASHION . WORLDWIDE SHIPPING
       </div>

       {/*Navigation */}
        <header className="flex items-center justify-between border-b border-espresso/10 px-6 py-5 md:px-12">
        <button className="md:hidden" aria-label="Open menu">
          <Menu size={22} />
        </button>

        <nav className="hidden gap-8 text-xs uppercase tracking-widest md:flex">
          <a href="#collections">Collections</a>
          <a href="#about">Our story</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="/" className="font-editorial text-4xl font-semibold tracking-[0.15em]">
          SUAVE
        </a>

        <button className="flex items-center gap-2" aria-label="Shopping bag">
          <ShoppingBag size={21} />
          <span className="hidden text-xs uppercase tracking-widest md:inline">
            Bag (0)
          </span>
        </button>
      </header>

 {/* Hero section */}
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
            href="#collections"
            className="mt-10 flex w-fit items-center gap-4 border-b border-espresso pb-3 text-xs uppercase tracking-[0.2em]"
          >
            Discover the collection
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Temporary editorial image placeholder */}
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

      {/* Collections */}
      <section id="collections" className="px-8 py-24 md:px-16">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-terracotta">
              Curated for you
            </p>
            <h2 className="font-editorial text-5xl md:text-6xl">
              Explore our world
            </h2>
          </div>
          <ArrowRight size={24} />
        </div>

        <p className="max-w-md text-sm leading-7 text-espresso/70">
          Discover pieces that celebrate individuality, craftsmanship
          and contemporary African style.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-espresso px-8 py-12 text-center text-ivory">
        <p className="font-editorial text-4xl tracking-widest">SUAVE</p>
        <p className="mt-3 text-xs tracking-[0.2em]">
          WEAR YOUR PRESENCE.
        </p>
        <p className="mt-8 text-xs text-ivory/50">
          © 2027 SUAVE. All rights reserved.
        </p>
      </footer>

    </main>
  )
}

export default App