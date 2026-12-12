/** Halaman Produk versi Mandarin (route `/zh/products`). */
import {
  ProductsPage,
  productsMetadata,
} from "@/components/produk/products-page"

export const metadata = productsMetadata("zh")

export default function Products() {
  return <ProductsPage locale="zh" />
}
