import { formatCurrency, getImagePath, isAvailable } from "@/src/helpers"
import type { Product } from "@/src/schemas"
import Image from "next/image"
import Link from "next/link"
import DeleteProductForm from "./DeleteProductForm"
import { Edit3, Package, DollarSign, ImageIcon } from "lucide-react"

export default function ProductsTable({ products }: { products: Product[] }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
            <tr>
              <th
                scope="col"
                className="py-4 pl-6 pr-3 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider"
              >
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Imagen
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider"
              >
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Producto
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider"
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Precio
                </div>
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider"
              >
                Inventario
              </th>
              <th scope="col" className="relative py-4 pl-3 pr-6">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {products.map((product, index) => (
              <tr
                key={product.id}
                className={`hover:bg-slate-50 transition-colors duration-150 ${index % 2 === 0 ? "bg-white" : "bg-slate-25"}`}
              >
                <td className="py-6 pl-6 pr-3">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shadow-md border border-slate-200">
                    <Image
                      src={getImagePath(product.image) || "/placeholder.svg"}
                      alt={`Imagen de producto ${product.name}`}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                </td>
                <td className="px-6 py-6">
                  <div className="text-sm font-semibold text-slate-900 line-clamp-2">{product.name}</div>
                </td>
                <td className="px-6 py-6">
                  <div className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-block">
                    {formatCurrency(product.price)}
                  </div>
                </td>
                <td className="px-6 py-6">
                  {isAvailable(product.stock) ? (
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-700">{product.stock} unidades</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-2 rounded-full">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      Agotado
                    </div>
                  )}
                </td>
                <td className="relative py-6 pl-3 pr-6 text-right">
                  <div className="flex gap-3 justify-end items-center">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium"
                    >
                      <Edit3 className="w-4 h-4" />
                      Editar
                      <span className="sr-only">, {product.name}</span>
                    </Link>
                    <DeleteProductForm productId={product.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
