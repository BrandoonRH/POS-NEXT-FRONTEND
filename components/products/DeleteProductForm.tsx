import { Product } from '@/src/schemas'
import { revalidatePath } from 'next/cache'

export default function DeleteProductForm({ productId }: { productId: Product['id'] }) {
  /*
   * ✅ Server Actions Inline:
   * Al ser este un componente de servidor (Server Component),
   * es posible definir la Server Action (handleDeleteProduct) directamente dentro del mismo archivo (inline).
   * Esto es posible porque el código se ejecuta en el servidor y Next.js puede identificar y manejar la acción de forma automática.
   *
   * ⚠ Si este fuera un Client Component (usando 'use client'), las Server Actions NO pueden definirse inline.
   * En ese caso, la acción debe ser exportada desde un archivo separado (en la carpeta /app o /actions),
   * ya que los Client Components no pueden tener código marcado con "use server".
   *
   * Más info: https://nextjs.org/docs/app/guides/forms
   */

  const handleDeleteProduct = async () => {
    'use server'
    const url = `${process.env.API_URL}/products/${productId}`
    const req = await fetch(url, {
      method: 'DELETE'
    })
    await req.json()
    revalidatePath('/admin/products')
    /*
     * 🔄 RevalidatePath después de eliminar:
     * Luego de eliminar un producto, es necesario actualizar la caché de las rutas que dependen de esos datos.
     * En este caso, usamos revalidatePath('/admin/products') para indicar a Next.js que vuelva a generar (revalidar) esa página.
     * Esto asegura que la lista de productos se actualice y refleje la eliminación, evitando mostrar datos obsoletos.
     *
     * Si no se usara revalidatePath, Next.js podría seguir mostrando la versión anterior de la página (cacheada),
     * haciendo parecer que el producto aún existe hasta que la caché expire o se realice una recarga forzada.
     *
     * Más info: https://nextjs.org/docs/app/guides/caching#revalidating-data
     */
  }
  return (
    <form action={handleDeleteProduct}>
      <input
        type="submit"
        value="Eliminar"
        className="text-red-500 hover:text-red-700 cursor-pointer"
      />
    </form>
  )
}
