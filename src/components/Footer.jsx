import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-lg font-bold text-white">eCommerce Store</h4>
          <p className="mt-2 text-sm text-gray-400">A small demo store built with Vite, React, Tailwind and Axios. Demo data provided by fakestoreapi.com.</p>
        </div>

        <div>
          <h5 className="font-semibold mb-2">Resources</h5>
          <ul className="space-y-1 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><a href="https://fakestoreapi.com" className="hover:text-white">FakeStore API</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold mb-2">Contact</h5>
          <p className="text-sm text-gray-400">questions@example.com</p>
          <div className="mt-4 flex items-center gap-3">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4v12h-4V8zM8.5 8h3.84v1.65h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V20H19v-6.3c0-1.5-.03-3.43-2.09-3.43-2.09 0-2.41 1.64-2.41 3.33V20h-4V8z" />
              </svg>
            </a>

            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor" aria-hidden>
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V21.9C18.34 21.13 22 16.99 22 12z" />
              </svg>
            </a>

            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor" aria-hidden>
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.89-.53 1.57-1.37 1.89-2.37-.83.49-1.75.84-2.72 1.03A4.15 4.15 0 0015.5 4c-2.3 0-4.16 1.86-4.16 4.15 0 .33.04.65.11.96C7.69 9.89 4.07 8.07 1.64 5.16c-.36.62-.57 1.33-.57 2.09 0 1.44.73 2.71 1.84 3.46-.68-.02-1.32-.21-1.88-.51v.05c0 2.02 1.44 3.71 3.34 4.09-.35.1-.72.15-1.1.15-.27 0-.53-.03-.78-.08.53 1.65 2.06 2.85 3.87 2.88A8.34 8.34 0 012 19.54 11.74 11.74 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68v-.53c.8-.58 1.5-1.3 2.05-2.13-.74.33-1.53.56-2.36.66z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4">
        <div className="container mx-auto px-4 text-sm text-gray-500 flex items-center justify-between">
          <div>© {new Date().getFullYear()} eCommerce Store. All rights reserved.</div>
          <div>Built with ❤️ • Store</div>
        </div>
      </div>
    </footer>
  )
}
