import { z } from 'zod'

export const ProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string(),
  price: z.coerce.number(),
  stock: z.number(),
  categoryId: z.number()
})

export const ProductsResponseSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number()
})

export const CategorySchema = z.object({
  id: z.number(),
  name: z.string()
})

export const CategoriesResponseSchema = z.array(CategorySchema)
export const CategoryWithProductsResponseSchema = CategorySchema.extend({
  products: z.array(ProductSchema)
})

export type Product = z.infer<typeof ProductSchema>

const ShoppingCartContentsSchema = ProductSchema.pick({
  name: true,
  price: true,
  image: true,
  stock: true
}).extend({
  productId: z.number(),
  quantity: z.number()
})

export const CouponResponseSchema = z.object({
  name: z.string().default(''),
  message: z.string(),
  percentage: z.coerce.number().min(0).max(100).default(0),
  expirationDate: z.string(),
  id: z.number()
})

export const CouponErrorResponseSchema = z.object({
  error: z.string(),
  message: z.string(),
  statusCode: z.number()
})

const OrderContentSchema = z.object({
  productId: z.number(),
  quantity: z.number(),
  price: z.number()
})
export const OrderSchema = z.object({
  total: z.number(),
  coupon: z.string().optional(),
  contents: z.array(OrderContentSchema).min(1, { message: 'El Carrito no puede ir vacio' })
})

/** Success / Error Response */
export const SuccessResponseSchema = z.object({
  message: z.string()
})
export const ErrorResponseSchema = z.object({
  message: z.array(z.string()),
  error: z.string(),
  statusCode: z.number()
})

export const ShoppingCartSchema = z.array(ShoppingCartContentsSchema)

export const ContentsSchema = z.object({
  id: z.number(),
  quantity: z.number(),
  price: z.string(),
  product: ProductSchema
})
export const TransactionResponseSchema = z.object({
  id: z.number(),
  total: z.string(),
  transactionDate: z.string(),
  discount: z.string().nullable(),
  coupon: z.string().nullable(),
  contents: z.array(ContentsSchema)
})

export const TransactionsResponseSchema = z.array(TransactionResponseSchema)

export const ProductFormSchema = z.object({
  name: z.string().min(1, { message: 'El Nombre del Producto no puede ir vacio' }),
  price: z.coerce
    .number({ message: 'Precio no válido' })
    .min(1, { message: 'El Precio debe ser mayor a 0' }),
  stock: z.coerce
    .number({ message: 'Inventario no válido' })
    .min(1, { message: 'El inventario debe ser mayor a 0' }),
  categoryId: z.coerce.number({ message: 'La Categoria no es válida' }).min(1, { message: 'Seleccione una categoria' }),
  image: z.string().min(1, { message: 'La imagen es requerida' })
})

export type ShoppingCart = z.infer<typeof ShoppingCartSchema>
export type CartItem = z.infer<typeof ShoppingCartContentsSchema>

export type Coupon = z.infer<typeof CouponResponseSchema>
export type CouponError = z.infer<typeof CouponErrorResponseSchema>
export type Transaction = z.infer<typeof TransactionResponseSchema>
