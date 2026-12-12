/** Halaman Produk versi Jepang (route `/ja/products`). */
import {
  ProductsPage,
  productsMetadata,
} from "@/components/produk/products-page"

export const metadata = productsMetadata("ja")

export default function Products() {
  return <ProductsPage locale="ja" />
}
