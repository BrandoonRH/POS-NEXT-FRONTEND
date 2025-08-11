"use client"
import { useState } from "react"
import Calendar from "react-calendar"
import "react-calendar/dist/Calendar.css"
import { format } from "date-fns"
import { useQuery } from "@tanstack/react-query"
import { getSalesByDate } from "@/src/api/api"
import TransactionSummary from "./TransactionSummary"
import { formatCurrency } from "@/src/helpers"
import { CalendarDays, DollarSign, ShoppingBag, TrendingUp } from "lucide-react"

type ValuePiece = Date | null
type Value = ValuePiece | [ValuePiece, ValuePiece]

export default function TransactionFilter() {
  const [date, setDate] = useState<Value>(new Date())
  const formattedDate = format(date?.toString() || new Date(), "yyyy-MM-dd")

  const { data, isLoading, isError } = useQuery({
    queryKey: ["sales", formattedDate],
    queryFn: () => getSalesByDate(formattedDate),
  })

  const total = data?.reduce((acc, transaction) => acc + +transaction.total, 0) ?? 0
  const transactionCount = data?.length ?? 0

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500 rounded-lg">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-green-600 text-sm font-medium">Total del Día</p>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(total)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-blue-600 text-sm font-medium">Transacciones</p>
              <p className="text-2xl font-bold text-blue-700">{transactionCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-purple-600 text-sm font-medium">Promedio</p>
              <p className="text-2xl font-bold text-purple-700">
                {transactionCount > 0 ? formatCurrency(total / transactionCount) : formatCurrency(0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-start">
        {/* Calendar Section */}
        <div className="lg:sticky lg:top-10">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-800">Seleccionar Fecha</h3>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Fecha seleccionada: {format(date?.toString() || new Date(), "dd/MM/yyyy")}
              </p>
            </div>
            <div className="p-6">
              <Calendar value={date} onChange={setDate} locale="es" className="w-full border-none shadow-none" />
            </div>
          </div>
        </div>

        {/* Transactions Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-6">
            <ShoppingBag className="w-6 h-6 text-gray-600" />
            <h3 className="text-xl font-semibold text-gray-800">
              Transacciones del {format(date?.toString() || new Date(), "dd/MM/yyyy")}
            </h3>
          </div>

          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 animate-pulse">
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {data ? (
            data.length ? (
              <div className="space-y-4">
                {data.map((transaction) => (
                  <TransactionSummary key={transaction.id} transaction={transaction} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hay ventas</h3>
                <p className="text-gray-500">No se encontraron transacciones para esta fecha.</p>
              </div>
            )
          ) : null}
        </div>
      </div>
    </div>
  )
}
