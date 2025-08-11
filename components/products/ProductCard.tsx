import { formatCurrency, isAvailable } from "@/src/helpers";
import { Product } from "@/src/schemas";
import Image from "next/image";
import AddProductButton from "./AddProductButton";
import { getImagePath } from "../../src/helpers";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded bg-white shadow relative p-5">
      <div className={`${!isAvailable(product.stock) && 'opacity-45'}`}> 
        <Image
          src={getImagePath(product.image)}
          alt={`Imagen de producto ${product.name}`}
          width={400}
          height={600}
          priority
        />
        <div className="p-3 space-y-2">
          <h3 className="text-xl font-bold text-gray-600">{product.name}</h3>
          <p className="text-gray-500">Disponibles: {product.stock}</p>
          <p className="text-2xl font-extrabold  text-gray-900">
            {formatCurrency(product.price)}
          </p>
        </div>
      </div>
      {isAvailable(product.stock) ? (
          <AddProductButton product={product} />
      ) : (
        <p className="bg-red-600 text-white text-sm font-bold rounded-3xl px-4 py-2 text-center mt-4 uppercase">
          Agotado
        </p>
      )}
    </div>
  );
}
