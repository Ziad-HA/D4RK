
import { useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { CartProvider } from './context/CartContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Collections from './pages/Collections'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Account from './pages/Account'
import TrackOrder from './pages/TrackOrder'
import { playSound } from './utils/sound'
import { brand } from './data/brand'
import { categories, collections, formatPrice, getProduct } from './data/products'



const PAGE_META = {
  '/': ['D4RK — Streetwear Accessories from Alexandria, Egypt', 'D4RK is a streetwear accessories brand from Alexandria, Egypt. Shop caps, beanies, backpacks, jewelry and eyewear with cash on delivery.'],
  '/shop': ['Shop Streetwear Accessories | D4RK', 'Shop D4RK caps, beanies, backpacks, jewelry and eyewear. Cash on delivery and delivery across Egypt.'],
  '/collections': ['Collections | D4RK Streetwear Accessories', 'Browse D4RK collections: new drops, essentials and sale pieces from Alexandria, Egypt.'],
  '/about': ['About D4RK — Streetwear Accessories from Alexandria', 'D4RK makes streetwear accessories in Alexandria, Egypt: caps, beanies, backpacks, jewelry and eyewear.'],
  '/contact': ['Contact D4RK — WhatsApp and Email', 'Contact D4RK on WhatsApp or email about sizing, drops and orders.'],
  '/cart': ['Your Cart | D4RK', 'Review your D4RK cart before checkout.'],
  '/checkout': ['Checkout | D4RK', 'Complete your D4RK order with cash on delivery, InstaPay or Vodafone Cash.'],
  '/track-order': ['Track Your Order | D4RK', 'Track your D4RK order status.'],
  '/account': ['Your Account | D4RK', 'Your D4RK account.'],
}

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const [key, val] = selector.match(/\[(\w+)="([^"]+)"\]/).slice(1)
    el.setAttribute(key, val)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

function PageMeta() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    let [title, description] = PAGE_META[pathname] || PAGE_META['/']
    const productMatch = pathname.match(/^\/product\/(.+)$/)
    const collectionMatch = pathname.match(/^\/collections\/(.+)$/)
    if (productMatch) {
      const product = getProduct(productMatch[1])
      if (product) {
        title = `${product.name} — ${formatPrice(product.price)} | D4RK`
        description = `${product.description} Streetwear accessories from Alexandria, Egypt, with cash on delivery.`
      }
    } else if (collectionMatch) {
      const collection = collections.find((c) => c.slug === collectionMatch[1])
      if (collection) {
        title = `${collection.name} | D4RK Streetwear Accessories`
        description = `${collection.name} at D4RK — streetwear accessories from Alexandria, Egypt. Cash on delivery available.`
      }
    } else if (pathname === '/shop') {
      const category = new URLSearchParams(search).get('category')
      const cat = categories.find((c) => c.slug === category)
      if (cat) {
        title = `${cat.name} | D4RK Streetwear Accessories`
        description = `Shop D4RK ${cat.name.toLowerCase()} from Alexandria, Egypt. Cash on delivery and delivery across Egypt.`
      }
    }
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', `https://www.d4rk.eu.org${pathname}`)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    const canonical = document.head.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `https://www.d4rk.eu.org${pathname}`)
  }, [pathname, search])
  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function GlobalSounds() {
  useEffect(() => {
    const handleClick = (event) => {
      const target = event.target

      if (!(target instanceof Element)) return

      const interactiveElement = target.closest(
        'button, a, [role="button"], input[type="submit"], input[type="button"]'
      )

      if (!interactiveElement) return
      if (interactiveElement.hasAttribute('disabled')) return
      if (interactiveElement.getAttribute('aria-disabled') === 'true') return

      const soundType = interactiveElement.dataset.sound || 'click'

      playSound(soundType)
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return null
}

function WhatsAppButton() {
  const message = encodeURIComponent(
    'Hello D4RK! I need help with my order.'
  )

  return (
    <a
      href={`https://wa.me/${brand.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <MessageCircle size={27} strokeWidth={2.2} />
    </a>
  )
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <PageMeta />
        <GlobalSounds />

        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/collections/:slug" element={<Collections />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/account" element={<Account />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>

        <WhatsAppButton />
      </BrowserRouter>
    </CartProvider>
  )
}
