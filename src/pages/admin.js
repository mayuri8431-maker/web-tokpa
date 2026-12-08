import { products } from './products.js'

export function Admin() {
  return `
    <h1 class="text-3xl font-bold mb-6">แอดมิน</h1>
    ${
      products.length === 0
        ? `<p class="text-slate-500">ยังไม่มีสินค้า</p>`
        : `<table class="w-full text-left border">
            <tr class="bg-slate-900 text-white">
              <th class="p-2">ID</th><th class="p-2">สินค้า</th><th class="p-2">ราคา</th>
            </tr>
            ${products.map((p) => `
              <tr class="border-t">
                <td class="p-2">${p.id}</td>
                <td class="p-2">${p.name}</td>
                <td class="p-2">฿${p.price}</td>
              </tr>`).join('')}
          </table>`
    }`
}