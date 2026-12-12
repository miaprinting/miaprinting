/** Halaman Produk versi Melayu (route `/ms/produk`). */
import {
  ProductsPage,
  productsMetadata,
} from "@/components/produk/products-page"

export const metadata = productsMetadata("ms")

export default function Products() {
  return <ProductsPage locale="ms" />
}
