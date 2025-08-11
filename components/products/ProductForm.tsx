import { CategoriesResponseSchema, type Product } from "@/src/schemas"
import UploadImageProduct from "./UploadImageProduct"
import { Package, DollarSign, Hash, Tag } from "lucide-react"

async function getCategories() {
  const url = `${process.env.API_URL}/categories`
  const req = await fetch(url)
  const json = await req.json()
  return CategoriesResponseSchema.parse(json)
}

export default async function ProductForm({ product }: { product?: Product }) {
  const categories = await getCategories()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="space-y-3">
          <label
            htmlFor="name"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider"
          >
            <Package className="w-4 h-4 text-slate-500" />
            Nombre Producto
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ingresa el nombre del producto"
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 bg-white shadow-sm hover:shadow-md"
            name="name"
            defaultValue={product?.name}
          />
        </div>

        <div className="space-y-3">
          <label
            htmlFor="price"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider"
          >
            <DollarSign className="w-4 h-4 text-slate-500" />
            Precio
          </label>
          <input
            id="price"
            type="number"
            placeholder="0.00"
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 bg-white shadow-sm hover:shadow-md"
            name="price"
            min={0}
            step="0.01"
            defaultValue={product?.price}
          />
        </div>

        <div className="space-y-3">
          <label
            htmlFor="stock"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider"
          >
            <Hash className="w-4 h-4 text-slate-500" />
            Inventario
          </label>
          <input
            id="stock"
            type="number"
            placeholder="Cantidad disponible"
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 bg-white shadow-sm hover:shadow-md"
            name="stock"
            min={0}
            defaultValue={product?.stock}
          />
        </div>

        <div className="space-y-3">
          <label
            htmlFor="categoryId"
            className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider"
          >
            <Tag className="w-4 h-4 text-slate-500" />
            Categoría
          </label>
          <select
            id="categoryId"
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-200 bg-white shadow-sm hover:shadow-md appearance-none cursor-pointer"
            name="categoryId"
            defaultValue={product?.categoryId}
          >
            <option value="" className="text-slate-500">
              Seleccionar Categoría
            </option>
            {categories &&
              categories.map((category) => (
                <option key={category.id} value={category.id} className="text-slate-900">
                  {category.name}
                </option>
              ))}
          </select>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Imagen del Producto</h3>
          <UploadImageProduct currentImage={product?.image} />
        </div>
      </div>
    </div>
  )
}
