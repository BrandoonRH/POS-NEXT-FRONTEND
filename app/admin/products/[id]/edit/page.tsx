import EditProductForm from "@/components/products/EditProductForm"
import ProductForm from "@/components/products/ProductForm"
import Heading from "@/components/ui/Heading"
import { ProductSchema } from "@/src/schemas"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Edit3 } from "lucide-react"

async function getProduct(id: string) {
  const url = `${process.env.API_URL}/products/${id}`
  const req = await fetch(url)
  const json = await req.json()
  if (!req.ok) {
    notFound()
  }
  return ProductSchema.parse(json)
}

type Params = Promise<{ id: string }>

export default async function EditProductPage({ params }: { params: Params }) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="bg-indigo-100 p-3 rounded-xl">
            <Edit3 className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <Heading>Editar Producto</Heading>
            <p className="text-slate-600 font-medium text-lg mt-1">{product.name}</p>
          </div>
        </div>
        <Link
          href="/admin/products?page=1"
          className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-semibold py-3 px-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver
        </Link>
      </div>

      <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-lg border border-slate-200 p-8">
        <EditProductForm>
          <ProductForm product={product} />
        </EditProductForm>
      </div>
    </div>
  )
}
