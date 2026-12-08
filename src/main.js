import './style.css'
import { Home } from './pages/home.js'
import { Products } from './pages/products.js'
import { Cart } from './pages/cart.js'
import { Admin } from './pages/admin.js'

const routes = {
  '/': Home,
  '/products': Products,
  '/cart': Cart,
  '/admin': Admin,
}

const NotFound = () => `
  <div class="text-center py-24">
    <h1 class="text-6xl font-bold text-sky-500">404</h1>
    <p class="mt-2 text-slate-500">ไม่พบหน้า</p>
  </div>`

function render() {
  const path = location.pathname
  const page = routes[path] || NotFound
  document.querySelector('#app').innerHTML = `
    <nav class="bg-slate-900 text-white px-6 py-4 flex gap-6">
    <b class="mr-auto">BLUEWAVE TACKLE</b>
    <a href="/" data-link>หน้าแรก</a>
    <a href="/products" data-link>สินค้า</a>
    <a href="/cart" data-link>ตะกร้าสินค้า</a>
    <a href="/admin" data-link>แอดมิน</a>
</nav>
    <main class="max-w-4xl mx-auto p-6">${page()}</main>`
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link]')
  if (!a) return
  e.preventDefault()
  history.pushState({}, '', a.getAttribute('href'))
  render()
})

window.addEventListener('popstate', render)
render()