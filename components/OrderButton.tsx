// components/OrderButton.tsx
"use client";

import {
  trackPurchase,
  trackInitiateCheckout,
  trackAddToCart,
} from "@/lib/fpixel";

interface Product {
  id: string;
  name: string;
  price: number;
  category?: string;
}

interface OrderButtonProps {
  product: Product;
  className?: string;
}

export default function OrderButton({
  product,
  className = "",
}: OrderButtonProps) {
  const handleAddToCart = (): void => {
    trackAddToCart(product.name, product.price, "USD", {
      content_ids: [product.id],
      content_type: "product",
      content_category: product.category,
    });

    console.log("Added to cart:", product.name);
    // Your add to cart logic here
  };

  const handleCheckout = (): void => {
    trackInitiateCheckout(product.price, "USD", {
      content_ids: [product.id],
      content_name: product.name,
      content_type: "product",
      num_items: 1,
    });

    console.log("Initiating checkout for:", product.name);
    // Navigate to checkout page
    // router.push('/checkout');
  };

  const handleOrder = (): void => {
    trackPurchase(product.price, "USD", {
      content_name: product.name,
      content_ids: [product.id],
      content_type: "product",
      num_items: 1,
    });

    console.log("Order placed for:", product.name);
    // Your order completion logic here
    // router.push('/thank-you');
  };

  return (
    <div className={`space-x-4 ${className}`}>
      <button
        onClick={handleAddToCart}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
        type="button"
      >
        Add to Cart
      </button>

      <button
        onClick={handleCheckout}
        className="bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600 transition-colors"
        type="button"
      >
        Checkout
      </button>

      <button
        onClick={handleOrder}
        className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition-colors"
        type="button"
      >
        Place Order
      </button>
    </div>
  );
}
