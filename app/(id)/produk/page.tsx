/**
 * Halaman Produk (route `/produk`). Isinya di
 * `components/produk/products-page.tsx`, dipakai bersama versi Inggrisnya
 * (`/en/products`). Alamat lama `/portofolio` dan `/layanan` dialihkan ke
 * sini lewat `redirects()` di `next.config.ts`.
 */
import {
  ProductsPage,
  productsMetadata,
} from "@/components/produk/products-page"

export const metadata = productsMetadata("id")

export default function ProdukPage() {
  return <ProductsPage locale="id" />
}
