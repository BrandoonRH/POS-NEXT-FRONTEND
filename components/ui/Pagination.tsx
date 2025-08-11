import Link from "next/link"
import React from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

type PaginationProps = {
  page: number
  totalPage: number
  baseUrl: string
}

export default function Pagination({ page, totalPage, baseUrl }: PaginationProps) {
  const getVisiblePages = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, page - delta); i <= Math.min(totalPage - 1, page + delta); i++) {
      range.push(i)
    }

    if (page - delta > 2) {
      rangeWithDots.push(1, "...")
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (page + delta < totalPage - 1) {
      rangeWithDots.push("...", totalPage)
    } else if (totalPage > 1) {
      rangeWithDots.push(totalPage)
    }

    return rangeWithDots
  }

  const visiblePages = getVisiblePages()

  return (
    <nav className="flex justify-center py-8">
      <div className="flex items-center bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        {page > 1 && (
          <Link
            href={`${baseUrl}?page=${page - 1}`}
            className="flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors duration-200 border-r border-slate-200"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="ml-1 hidden sm:inline">Anterior</span>
          </Link>
        )}

        {visiblePages.map((currentPage, index) => (
          <React.Fragment key={index}>
            {currentPage === "..." ? (
              <div className="flex items-center justify-center px-4 py-3 text-slate-400 border-r border-slate-200">
                <MoreHorizontal className="w-4 h-4" />
              </div>
            ) : (
              <Link
                href={`${baseUrl}?page=${currentPage}`}
                className={`flex items-center justify-center px-4 py-3 text-sm font-medium transition-all duration-200 border-r border-slate-200 last:border-r-0 ${
                  page === currentPage
                    ? "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {currentPage}
              </Link>
            )}
          </React.Fragment>
        ))}

        {page < totalPage && (
          <Link
            className="flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors duration-200"
            href={`${baseUrl}?page=${page + 1}`}
          >
            <span className="mr-1 hidden sm:inline">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </nav>
  )
}
