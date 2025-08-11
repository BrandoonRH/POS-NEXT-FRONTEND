"use client"

import { useStore } from "@/src/store"
import type { FormEvent } from "react"
import { Ticket, Gift } from "lucide-react"

export default function CouponForm() {
  const applyCoupn = useStore((state) => state.applyCoupon)
  const coupon = useStore((state) => state.coupon)
  const couponError = useStore((state) => state.couponError)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const couponName = formData.get("coupon_name")?.toString()!
    if (!couponName.length) return
    await applyCoupn(couponName)
  }

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-amber-100 p-2 rounded-lg">
          <Gift className="w-5 h-5 text-amber-600" />
        </div>
        <h3 className="font-bold text-amber-800 text-lg">Canjear Cupón</h3>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Ticket className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-500" />
            <input
              type="text"
              className="w-full pl-10 pr-4 py-3 bg-white border border-amber-200 rounded-xl focus:ring-4 focus:ring-amber-100 focus:border-amber-400 transition-all duration-200 placeholder-amber-400"
              placeholder="Ingresa tu cupón"
              name="coupon_name"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            Canjear
          </button>
        </div>
      </form>

      {(couponError.message || coupon.message) && (
        <div
          className={`mt-4 p-3 rounded-xl text-center font-medium ${
            couponError.message
              ? "bg-red-100 text-red-700 border border-red-200"
              : "bg-green-100 text-green-700 border border-green-200"
          }`}
        >
          {couponError.message || coupon.message}
        </div>
      )}
    </div>
  )
}
