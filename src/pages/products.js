export const products = []

export function Products() {
  return `
    <h1 class="text-3xl font-bold mb-6">สินค้า</h1>
    ${
      products.length === 0
        ? `<p class="text-slate-500">ยังไม่มีสินค้า</p>`
        : `<div class="grid grid-cols-2 gap-4">
            ${products.map((p) => `
              <div class="border rounded p-4">
                <h3 class="font-semibold">${p.name}</h3>
                <p class="text-sky-600 font-bold">฿${p.price.toLocaleString()}</p>
              </div>`).join('')}
          </div>`
    }`
}