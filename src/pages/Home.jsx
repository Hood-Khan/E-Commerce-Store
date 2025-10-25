import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Hero from '../components/Hero'
import api from '../utils/api'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    // fetch a few products for the home preview
    api.get('/products?limit=4')
      .then((res) => { if (mounted) setFeatured(res.data) })
      .catch((err) => { if (mounted) setError(err.message || 'Failed to load') })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  return (
    <section className="py-8">
      <Hero
        title="Quality products, great prices"
        subtitle="A curated catalog built as a demo — powered by Vite, React, Tailwind and Axios."
        products={featured}
      />

      <div className="container mx-auto px-4 mt-8">
        <h2 className="text-2xl font-semibold mb-4">Featured products</h2>
        {loading && <p>Loading featured products…</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
