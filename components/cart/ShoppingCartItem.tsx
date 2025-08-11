"use client"

import { formatCurrency, getImagePath } from "@/src/helpers"
import type { CartItem } from "@/src/schemas"
import { useStore } from "@/src/store"
import Image from "next/image"
import { Trash2, Minus, Plus } from "lucide-react"

export default function ShoppingCartItem({ item }: { item: CartItem }) {
  const updateQuantity = useStore((state) => state.updateQuantity)
  const removeProduct = useStore((state) => state.removeProduct)

  return (
    <li className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-4 relative group">
      <div className="flex items-start gap-4">
        {/* Product Image */}
        <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
          <Image
            src={getImagePath(item.image) || "/placeholder.svg"}
            alt={`Imagen del producto ${item.name}`}
            width={80}
            height={80}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0 space-y-2">
          <h3 className="font-semibold text-slate-800 text-sm leading-tight line-clamp-2">{item.name}</h3>
          <p className="text-emerald-600 font-bold text-lg">{formatCurrency(item.price)}</p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Cantidad:</span>
            <div className="flex items-center bg-slate-50 rounded-lg border border-slate-200">
              <button
                onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                className="p-1.5 hover:bg-slate-100 rounded-l-lg transition-colors duration-200"
                disabled={item.quantity <= 1}
              >
                <Minus className="w-3 h-3 text-slate-600" />
              </button>
              <select
                className="bg-transparent text-center text-sm font-medium text-slate-800 border-0 focus:ring-0 w-12 appearance-none cursor-pointer"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.productId, +e.target.value)}
              >
                {Array.from({ length: item.stock }, (_, index) => index + 1).map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
              <button
                onClick={() => updateQuantity(item.productId, Math.min(item.stock, item.quantity + 1))}
                className="p-1.5 hover:bg-slate-100 rounded-r-lg transition-colors duration-200"
                disabled={item.quantity >= item.stock}
              >
                <Plus className="w-3 h-3 text-slate-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Remove Button */}
        <button
          className="absolute top-3 right-3 p-2 rounded-full bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-600 transition-all duration-200 opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100"
          type="button"
          onClick={() => removeProduct(item.productId)}
          title="Eliminar producto"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </li>
  )
}


/* 
!🔒 ERROR: Variables de entorno en Next.js - Cliente vs Servidor

 ❌ ESTO NO FUNCIONA en componentes cliente:
src={`${process.env.API_URL}/img/${item.image}`}
 Error: process.env.API_URL es undefined en el cliente

 🔍 PROBLEMA: Next.js tiene dos entornos diferentes:
 1. 🖥️  SERVIDOR (Node.js) - Tiene acceso a TODAS las variables de entorno
 2. 🌐 CLIENTE (Browser) - Solo puede acceder a variables con prefijo NEXT_PUBLIC_

 📝 SOLUCIÓN 1: Usar prefijo NEXT_PUBLIC_ en .env.local
 NEXT_PUBLIC_API_URL=http://localhost:3000/api
 ✅ Ahora SÍ funciona en componentes cliente:
src={`${process.env.NEXT_PUBLIC_API_URL}/img/${item.image}`}

 📝 SOLUCIÓN 2: Pasar la variable desde servidor a cliente
 En página/layout (servidor):
const apiUrl = process.env.API_URL; // Sin NEXT_PUBLIC_
 Pasarla como prop al componente cliente

 🔐 IMPORTANTE - Seguridad:
 ⚠️  NEXT_PUBLIC_ variables son PÚBLICAS (visibles en el navegador)
 ✅ Solo usa NEXT_PUBLIC_ para datos que pueden ser públicos (URLs, IDs públicos)
 ❌ NUNCA uses NEXT_PUBLIC_ para secretos (API keys, tokens, passwords)

 📋 REGLAS RÁPIDAS:
 - Componente servidor: process.env.CUALQUIER_VARIABLE
 - Componente cliente: process.env.NEXT_PUBLIC_VARIABLE
 - Variables públicas: NEXT_PUBLIC_
 - Variables secretas: Sin prefijo (solo servidor) */