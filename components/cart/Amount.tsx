import { formatCurrency } from "@/src/helpers"
import { TrendingDown, DollarSign } from "lucide-react"

type AmountProps = {
  label: string
  amount: number
  discout?: boolean
}

export default function Amount({ amount, label, discout }: AmountProps) {
  return (
    <div
      className={`flex justify-between items-center py-3 px-4 rounded-xl transition-all duration-200 ${
        discout
          ? "bg-gradient-to-r from-red-50 to-red-100 border border-red-200 text-red-800"
          : "bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200"
      }`}
    >
      <dt className="flex items-center gap-2 text-base font-semibold">
        {discout ? (
          <TrendingDown className="w-5 h-5 text-red-500" />
        ) : (
          <DollarSign className="w-5 h-5 text-emerald-600" />
        )}
        {label}
      </dt>
      <dd className={`text-xl font-bold ${discout ? "text-red-700" : "text-emerald-700"}`}>
        {discout && "-"}
        {formatCurrency(amount)}
      </dd>
    </div>
  )
}
