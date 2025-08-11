import { formatCurrency, getImagePath } from "@/src/helpers"
import type { Transaction } from "@/src/schemas"
import Image from "next/image"
import { Package, Tag, Receipt, CreditCard } from "lucide-react"

export default function TransactionSummary({
  transaction,
}: {
  transaction: Transaction
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-semibold text-gray-700">Transacción #{transaction.id}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CreditCard className="w-4 h-4" />
            <span>Venta completada</span>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="divide-y divide-gray-100">
        {transaction.contents.map((item) => (
          <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors duration-150">
            <div className="flex items-center gap-6">
              <div className="relative w-20 h-20 flex-shrink-0">
                <Image
                  src={getImagePath(item.product.image)}
                  alt={`Imagen del producto ${item.product.name}`}
                  className="absolute rounded-lg object-cover border border-gray-200"
                  fill
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold text-gray-900 truncate">{item.product.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Package className="w-4 h-4" />
                        <span>Cantidad: {item.quantity}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">{formatCurrency(+item.price)}</p>
                    <p className="text-sm text-gray-500">{formatCurrency(+item.price / item.quantity)} c/u</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <div className="space-y-3">
          {transaction.coupon && (
            <>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-green-600">
                  <Tag className="w-4 h-4" />
                  <span className="font-medium">Cupón Utilizado</span>
                </div>
                <span className="font-semibold text-green-700 bg-green-100 px-2 py-1 rounded-full text-xs">
                  {transaction.coupon}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-green-600 font-medium">Descuento Aplicado</span>
                <span className="text-green-700 font-semibold">
                  - {formatCurrency(transaction.discount ? +transaction.discount : 0)}
                </span>
              </div>
              <hr className="border-gray-200" />
            </>
          )}

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">Total Final</span>
            <span className="text-2xl font-bold text-gray-900 bg-gray-100 px-4 py-2 rounded-lg">
              {formatCurrency(+transaction.total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
