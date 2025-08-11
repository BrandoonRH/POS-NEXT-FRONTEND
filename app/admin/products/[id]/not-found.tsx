import { Ghost, Home, Search } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 space-y-6">
          <div className="flex justify-center">
            <div className="bg-slate-100 p-6 rounded-full">
              <Ghost className="w-16 h-16 text-slate-400" />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-800">Producto no encontrado</h2>
            <p className="text-slate-600 leading-relaxed">
              El producto que buscas no existe o ha sido eliminado de nuestro sistema.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link
              href="/admin/products?page=1"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Search className="w-5 h-5" />
              Ver productos
            </Link>
            <Link
              href="/admin"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-semibold py-3 px-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Home className="w-5 h-5" />
              Inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
