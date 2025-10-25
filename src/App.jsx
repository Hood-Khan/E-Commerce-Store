import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Footer from './components/Footer'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'

export default function App() {
	return (
		<ThemeProvider>
			<Router>
				<div className="min-h-screen bg-linear-to-b from-sky-50 to-white dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100">
					<Navbar />
					<main className="container mx-auto px-4 py-8">
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/products" element={<Products />} />
							<Route path="/products/:id" element={<ProductDetail />} />
							<Route path="/cart" element={<Cart />} />
							<Route path="/checkout" element={<Checkout />} />
						</Routes>
					</main>
					<Footer />
				</div>
			</Router>
		</ThemeProvider>
	)
}
