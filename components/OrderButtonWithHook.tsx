// components/OrderButtonWithHook.tsx
"use client";

import { useFacebookPixel } from "@/hooks/useFacebookPixel";

interface Product {
  id: string;
  name: string;
  price: number;
  category?: string;
}

interface OrderButtonWithHookProps {
  product: Product;
}

export default function OrderButtonWithHook({
  product,
}: OrderButtonWithHookProps) {
  const { trackAddToCart, trackInitiateCheckout, trackPurchase } =
    useFacebookPixel();

  const handleAddToCart = (): void => {
    trackAddToCart(product.name, product.price, "USD", {
      content_ids: [product.id],
      content_type: "product",
    });
  };

  const handleCheckout = (): void => {
    trackInitiateCheckout(product.price, "USD", {
      content_ids: [product.id],
      content_name: product.name,
    });
  };

  const handleOrder = (): void => {
    trackPurchase(product.price, "USD", {
      content_name: product.name,
      content_ids: [product.id],
      content_type: "product",
      num_items: 1,
    });
  };

  return (
    <div className="space-x-4">
      <button
        onClick={handleAddToCart}
        className="bg-blue-500 text-white px-6 py-2 rounded"
        type="button"
      >
        Add to Cart
      </button>

      <button
        onClick={handleCheckout}
        className="bg-yellow-500 text-white px-6 py-2 rounded"
        type="button"
      >
        Checkout
      </button>

      <button
        onClick={handleOrder}
        className="bg-green-500 text-white px-6 py-2 rounded"
        type="button"
      >
        Place Order
      </button>
    </div>
  );
}
