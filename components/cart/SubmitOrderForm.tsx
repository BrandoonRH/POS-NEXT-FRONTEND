"use client"

import { submitOrder } from "@/actions/submit-order.action"
import { useActionState, useEffect } from "react"
import { useStore } from "@/src/store"
import { toast } from "react-toastify"
import { CreditCard } from "lucide-react"

export default function SubmitOrderForm() {
  const total = useStore((state) => state.total)
  const coupon = useStore((state) => state.coupon.name)
  const contents = useStore((state) => state.contents)
  const cleanCart = useStore((state) => state.cleanCart)

  const order = {
    total,
    coupon,
    contents,
  }

  const submitOrderWithData = submitOrder.bind(null, order)
  const [state, dispatch] = useActionState(submitOrderWithData, {
    errors: [],
    success: "",
  })

  useEffect(() => {
    if (state.errors) {
      state.errors.forEach((error) => {
        toast.error(error)
      })
    }
    if (state.success) {
      toast.success(state.success)
      cleanCart()
    }
  }, [state])

  return (
    <form action={dispatch} className="w-full">
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        disabled={contents.length === 0}
      >
        <CreditCard className="w-6 h-6" />
        <span className="text-lg">Finalizar Compra</span>
        <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
          {contents.length} 
        </div>
      </button>
    </form>
  )
}
