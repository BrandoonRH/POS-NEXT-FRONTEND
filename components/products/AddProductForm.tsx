"use client"
import { useActionState, useEffect } from "react"
import type React from "react"
import { addProduct } from "@/actions/add-product.action"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"

export default function AddProductForm({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  const [state, dispath] = useActionState(addProduct, {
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
          className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-200"
        >
          <Plus className="w-5 h-5" />
          Agregar Producto
        </button>
      </div>
    </form>
  )
}
