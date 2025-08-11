"use client"
import { useActionState, useEffect } from "react"
import type React from "react"
import { toast } from "react-toastify"
import { useParams, useRouter } from "next/navigation"
import { updateProduct } from "@/actions/update-product.action"
import { Save } from "lucide-react"

export default function EditProductForm({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { id } = useParams<{ id: string }>()

  const updateProductId = updateProduct.bind(null, +id)
  const [state, dispath] = useActionState(updateProductId, {
    errors: [],
    success: "",
  })

  useEffect(() => {
    if (state.errors) {
      state.errors.forEach((error) => toast.error(error))
    }
    if (state.success) {
      toast.success(state.success)
      router.push("/admin/products?page=1")
    }
  }, [state])

  return (
    <form action={dispath} className="space-y-8">
      {children}
      <div className="pt-6 border-t border-slate-200">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
        >
          <Save className="w-5 h-5" />
          Guardar Cambios
        </button>
      </div>
    </form>
  )
}
