'use server'
import { ErrorResponseSchema, Product, ProductFormSchema } from '@/src/schemas'

type ActionState = {
  errors: string[]
  success: string
}

export async function updateProduct(productId: Product['id'],prevState: ActionState, formData: FormData) {
  
  const product = ProductFormSchema.safeParse({
    name: formData.get('name'),
    price: formData.get('price'),
    stock: formData.get('stock'),
    categoryId: formData.get('categoryId'),
    image: formData.get('image'),
  })
  /* console.log(product) */
  if (!product.success) {
    return {
      errors: product.error.issues.map((error) => error.message),
      success: ''
    }
  }

  const url = `${process.env.API_URL}/products/${productId}`
  const req = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    }, 
    body: JSON.stringify(product.data)
  }); 
  const json = await req.json(); 

  if(!req.ok){
    const errors = ErrorResponseSchema.parse(json); 
    return {
        errors: errors.message.map(issue => issue),
        success: ''
    }
  }
  return {
    errors: [],
    success: 'Producto Actualizado Corretamente'
  }
}
