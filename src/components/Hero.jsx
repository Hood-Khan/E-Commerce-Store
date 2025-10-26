import { Link } from 'react-router-dom'
import reactLogo from '../assets/react.svg'
import { formatPKRFromUsd } from '../utils/currency'
import Typewriter from 'typewriter-effect'

export default function Hero({
  title = 'Find quality products at great prices',
  subtitle = 'Shop smarter with our interactive store — fast loading, crisp design, and accurate sample data built on modern web tech',
  primaryCta = { label: 'Shop now', to: '/products' },
  secondaryCta = { label: 'Learn more', to: '/' },
  image = reactLogo,
  products = [], // optional product previews
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-indigo-600 opacity-95 transform-gpu -skew-y-2 -translate-y-6" aria-hidden />

      <div className="relative container mx-auto px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 text-white">
            <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4">
              Featured • E-Commerce Store
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
              <Typewriter
                options={{
                  strings: [title],
                  autoStart: true,
                  loop: true,
                  delay: 100,
                  deleteSpeed: 100,
                  pauseFor: 2500,
                }}
              />
            </h1>
            <p className="mt-4 text-white/90 max-w-2xl">{subtitle}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={primaryCta.to} className="inline-flex items-center gap-3 bg-white text-sky-700 font-semibold px-5 py-3 rounded shadow hover:scale-[0.995] transition">
                {primaryCta.label}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M12.293 3.293a1 1 0 011.414 0l4 4a1 1 0 01.083 1.32l-.083.094-8 8a1 1 0 01-1.497-1.32l.083-.094L14.585 8H5a1 1 0 01-.117-1.993L5 6h9.585l-2.292-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>

              <Link to={secondaryCta.to} className="inline-flex items-center gap-2 text-white/95 px-4 py-3 rounded border border-white/20 hover:bg-white/5 transition">
                {secondaryCta.label}
              </Link>
            </div>

            <div className="mt-6 text-sm text-white/80">Free to try • Instantly explore sample data — no signup, no payment</div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-lg shadow-xl overflow-hidden bg-white/5 backdrop-blur-sm p-4">
              {products && products.length > 0 ? (
                <div className="grid grid-cols-1 gap-3">
                  {products.slice(0, 3).map(p => (
                    <div key={p.id} className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
                      <img src={p.image} alt={p.title} className="w-16 h-16 object-contain bg-white/10 p-2 rounded" />
                      <div className="flex-1">
                        <div className="font-medium text-sm text-white line-clamp-2">{p.title}</div>
                        <div className="text-sky-200 font-semibold">{formatPKRFromUsd(p.price)}</div>
                      </div>
                      <Link to={`/products/${p.id}`} className="text-xs bg-white text-sky-700 px-3 py-1 rounded">View</Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8">
                  <div className="bg-white/10 p-6 rounded-lg">
                    <img src={image} alt="hero" className="w-36 h-36 mx-auto" />
                  </div>
                  <div className="mt-4 text-white/90">Explore products and find what you love.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
