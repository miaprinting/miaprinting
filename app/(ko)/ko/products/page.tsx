/** Halaman Produk versi Korea (route `/ko/products`). */
import {
  ProductsPage,
  productsMetadata,
} from "@/components/produk/products-page"

export const metadata = productsMetadata("ko")

export default function Products() {
  return <ProductsPage locale="ko" />
}
