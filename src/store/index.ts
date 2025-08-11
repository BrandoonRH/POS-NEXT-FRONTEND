import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  Coupon,
  CouponError,
  CouponErrorResponseSchema,
  CouponResponseSchema,
  Product,
  ShoppingCart,
} from "../schemas";

interface Store {
  total: number;
  discount: number;
  contents: ShoppingCart;
  coupon: Coupon;
  couponError: CouponError;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: Product["id"], quantity: number) => void;
  removeProduct: (productId: Product["id"]) => void;
  calculateTotal: () => void;
  applyCoupon: (coupon: string) => Promise<void>;
  calculateDiscount: () => void;
  cleanCart: () => void;
}

//📷Satate inicial
const initialState = {
  total: 0,
    discount: 0,
    contents: [],
    coupon: {
      percentage: 0,
      expirationDate: "",
      id: 0,
      message: "",
      name: "",
    },
    couponError: {
      error: "",
      message: "",
      statusCode: 0,
    },
}
export const useStore = create<Store>()(
  devtools((set, get) => ({
    ...initialState,
    addToCart: (product) => {
      // 🔄 Destructuring: Extrae id y categoryId, el resto va a 'data'
      const { id: productId, categoryId, ...data } = product;

      // 🛒 Inicializa carrito vacío para almacenar el resultado
      let contents: ShoppingCart = [];

      // 🔍 Busca si el producto ya existe en el carrito
      const duplicated = get().contents.findIndex(
        (item) => item.productId === productId
      );

      if (duplicated >= 0) {
        // 📦 Control de stock: No permite agregar más si alcanzó el límite
        if (
          get().contents[duplicated].quantity >=
          get().contents[duplicated].stock
        )
          return;

        // ➕ Producto existente: Incrementa cantidad en 1
        contents = get().contents.map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      } else {
        // 🆕 Producto nuevo: Lo agrega al carrito con cantidad inicial = 1
        contents = [
          ...get().contents,
          {
            ...data,
            quantity: 1,
            productId,
          },
        ];
      }

      // 💾 Actualiza el estado del carrito con el nuevo contenido
      set(() => ({
        contents,
      }));
      get().calculateTotal();
    },

    updateQuantity: (productId, quantity) => {
      // 🔄 Recorre todo el carrito y actualiza SOLO el producto que coincida con el ID
      const contents = get().contents.map(
        (item) =>
          item.productId === productId
            ? { ...item, quantity } // ✅ Producto encontrado: actualiza quantity, mantiene resto
            : item // ❌ Producto diferente: lo deja igual
      );

      // 💾 Guarda el carrito actualizado en el estado
      set(() => ({
        contents,
      }));
      get().calculateTotal();

      //⚡Otra forma más corta
      /* set((state) => ({
        contents: state.contents.map((item) => item.productId === productId ? { ...item, quantity } : item)
      })); */
    },

    removeProduct: (productId) => {
      // 🗑️ Elimina un producto específico del carrito por su ID
      set((state) => ({
        // 🔍 filter() crea un NUEVO array que EXCLUYE el producto con ese ID
        contents: state.contents.filter((item) => item.productId !== productId),
      }));
      if(!get().contents.length){
        get().cleanCart();
        return;
      }
      get().calculateTotal();
    },
    calculateTotal: () => {
      set((state) => ({
        total: state.contents.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
      }));
      if (get().coupon.percentage) {
        get().calculateDiscount();
      }
    },
    applyCoupon: async (couponName) => {
      const request = await fetch("/coupons/api", {
        method: "POST",
        /* headers: {
          'Content-Type': 'application/json'
        }, */
        body: JSON.stringify({
          coupon_name: couponName,
        }),
      });

      const json = await request.json();
      if (json.error) {
        const error = CouponErrorResponseSchema.parse(json);
        set(() => ({
          couponError: error,
          coupon: {
            percentage: 0,
            expirationDate: "",
            id: 0,
            message: "",
            name: "",
          },
        }));
        if (get().coupon.percentage) {
          get().calculateDiscount();
        }
        return;
      }
      const coupon = CouponResponseSchema.parse(json);

      set(() => ({
        coupon,
        couponError: {
          error: "",
          message: "",
          statusCode: 0,
        },
      }));
      if (coupon.percentage) {
        get().calculateDiscount();
      }
    },
    calculateDiscount: () => {
      const discount = (get().total * get().coupon.percentage) / 100;
      set((state) => ({
        total: state.total - discount,
        discount,
      }));
    },
    cleanCart: () => {
      set(() => ({
        ...initialState,
      }));
    },
  }))
);

/* 
*🔍 findIndex() - Busca el ÍNDICE del primer elemento que cumple la condición
 !Retorna: número del índice (0, 1, 2...) o -1 si no encuentra nada

?const numbers = [10, 20, 30, 40];

✅ Encuentra el índice del primer número > 25
const index = numbers.findIndex(num => num > 25);
console.log(index); // 2 (posición del 30)

❌ No encuentra ningún número > 50
const notFound = numbers.findIndex(num => num > 50);
console.log(notFound); // -1

 🛒 En tu caso específico:
const duplicated = get().contents.findIndex(item => item.productId === productId)
 Busca el índice del producto que tiene el mismo ID
 Si lo encuentra: retorna su posición (0, 1, 2...)
 Si no existe: retorna -1

 💡 Diferencia con find():
 find() → retorna el ELEMENTO completo o undefined
 findIndex() → retorna el ÍNDICE (número) o -1 */

// ═══════════════════════════════════════════════════════════════════════════════

// !🔍 MÉTODO filter() - EXPLICACIÓN COMPLETA:

// ?💡 ¿QUÉ HACE?
// todo: Crea un NUEVO array con elementos que pasan una condición (test)

//const numbers = [1, 2, 3, 4, 5];

// ✅ Elementos que pasan el test (> 3) van al nuevo array
//const filtered = numbers.filter(num => num > 3);
//console.log(filtered); // [4, 5]
//console.log(numbers);  // [1, 2, 3, 4, 5] ← Original SIN cambios

// 🔒 INMUTABILIDAD:
// ❌ NO modifica el array original
// ✅ Retorna un array completamente NUEVO
// ✅ Es "pure function" - sin efectos secundarios

// 🎯 EN TU CASO:
// item.productId !== productId
// ↳ Condición: "mantén todos los productos EXCEPTO el que tiene este ID"
// ↳ Resultado: nuevo array sin el producto eliminado

// 💻 COMPARACIÓN:
// MUTABLE (❌ malo):     array.splice(index, 1)  → Modifica original
// INMUTABLE (✅ bueno):  array.filter(condition) → Crea nuevo array
