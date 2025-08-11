export async function POST(request: Request) {
  const { coupon_name } = await request.json();
  console.log(coupon_name);
  const url = `${process.env.API_URL}/coupons/apply-coupon`;
  const req = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      coupon_name,
    }),
  });
  const response = await req.json();
  return Response.json(response);
}
