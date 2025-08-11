import TransactionFilter from "@/components/transactions/TransactionFilter"
import Heading from "@/components/ui/Heading"
import { getSalesByDate } from "@/src/api/api"
import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query"
import { format } from "date-fns"
import { TrendingUp, Calendar } from "lucide-react"

export default async function SalesPage() {
  const queryClient = new QueryClient()
  const today = new Date()
  const formattedDate = format(today, "yyyy-MM-dd")

  await queryClient.prefetchQuery({
    queryKey: ["sales", formattedDate],
    queryFn: () => getSalesByDate(formattedDate),
  })

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <Heading>Ventas</Heading>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center justify-center gap-2 text-blue-700 mb-2">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">Panel de Control de Ventas</span>
          </div>
          <p className="text-blue-600 leading-relaxed">
            Visualiza y analiza tus ventas diarias. Utiliza el calendario interactivo para filtrar por fechas
            específicas y obtener insights detallados de tu negocio.
          </p>
        </div>
      </div>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <TransactionFilter />
      </HydrationBoundary>
    </div>
  )
}
