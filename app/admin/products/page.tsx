import ProductsTable from "@/components/products/ProductsTable"
import Heading from "@/components/ui/Heading"
import Pagination from "@/components/ui/Pagination"
import { isValidPage } from "@/src/helpers"
import { ProductsResponseSchema } from "@/src/schemas"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Plus } from "lucide-react"

async function getProducts(take: number, skip: number) {
  const url = `${process.env.API_URL}/products?take=${take}&skip=${skip}`
  const req = await fetch(url)
  const data = await req.json()
  return ProductsResponseSchema.parse(data)
}

type SearchParams = Promise<{ page: string }>

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const { page } = await searchParams
  if (!isValidPage(+page)) redirect("/admin/products?page=1")

  const productsPerPage = 10
  const skip = (+page - 1) * productsPerPage
  const { products, total } = await getProducts(productsPerPage, skip)
  const totalPage = Math.ceil(total / productsPerPage)
  if (+page > totalPage) redirect(`/admin/products?page=1`)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Heading>Administrar Productos</Heading>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          Nuevo Producto
        </Link>
      </div>

      <ProductsTable products={products} />

      <Pagination page={+page} totalPage={totalPage} baseUrl="/admin/products" />
    </div>
  )
}
