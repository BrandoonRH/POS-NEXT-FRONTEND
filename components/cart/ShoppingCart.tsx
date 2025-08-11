"use client"
import { useStore } from "@/src/store"
import ShoppingCartItem from "./ShoppingCartItem"
import Amount from "./Amount"
import CouponForm from "./CouponForm"
import SubmitOrderForm from "./SubmitOrderForm"
import { ShoppingBag, Package } from "lucide-react"

export default function ShoppingCart() {
  const contents = useStore((state) => state.contents)
  const total = useStore((state) => state.total)
  const discount = useStore((state) => state.discount)

  return (
    <div className="h-full flex flex-col">
      {contents.length ? (
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-slate-100 to-slate-50 px-6 py-3 rounded-2xl border border-slate-200">
              <ShoppingBag className="w-6 h-6 text-slate-600" />
              <h2 className="text-2xl font-bold text-slate-800">Resumen de Venta</h2>
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto">
            <ul className="space-y-4 divide-y-0">
              {contents.map((item) => (
                <ShoppingCartItem key={item.productId} item={item} />
              ))}
            </ul>
          </div>

          {/* Summary Section */}
          <div className="mt-6 pt-6 border-t-2 border-slate-200 bg-gradient-to-r from-slate-50 to-white rounded-2xl p-4 space-y-3">
            {discount > 0 && <Amount discout={true} label="Descuento" amount={discount} />}
            <Amount label="Total" amount={total} />
          </div>

          {/* Forms Section */}
          <div className="mt-6 space-y-4">
            <CouponForm />
            <SubmitOrderForm />
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
          <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-full p-8 mb-6 border border-slate-200">
            <Package className="w-16 h-16 text-slate-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-3">Tu carrito está vacío</h3>
          <p className="text-slate-600 text-lg leading-relaxed max-w-sm">
            ¡Explora nuestros productos y agrega algunos para comenzar tu compra!
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
            <ShoppingBag className="w-4 h-4" />
            <span>Productos esperando por ti</span>
          </div>
        </div>
      )}
    </div>
  )
}
