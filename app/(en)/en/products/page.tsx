/** Halaman Produk versi Inggris (route `/en/products`). */
import {
  ProductsPage,
  productsMetadata,
} from "@/components/produk/products-page"

export const metadata = productsMetadata("en")

export default function Products() {
  return <ProductsPage locale="en" />
}
