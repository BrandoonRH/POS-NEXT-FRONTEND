"use server";
import {
  ErrorResponseSchema,
  OrderSchema,
  SuccessResponseSchema,
} from "@/src/schemas";
import { revalidatePath, revalidateTag } from "next/cache";

/* type ActionStateType = {

} */
export async function submitOrder(data: unknown) {
  const order = OrderSchema.parse(data);
  if (order.coupon === "") delete order.coupon;

  const url = `${process.env.API_URL}/transactions`;
  const request = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...order }),
  });

  const json = await request.json();
  if (!request.ok) {
    const errors = ErrorResponseSchema.parse(json);
    return {
      errors: errors.message.map((issue) => issue),
      success: "",
    };
  }

  const success = SuccessResponseSchema.parse(json);
  revalidateTag('products-by-category')
  /* revalidatePath("/(store)/[categoryId]", 'page'); */
  return {
    errors: [],
    success: success.message,
  };
}
