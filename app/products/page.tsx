// app/products/page.tsx
import OrderButton from "@/components/OrderButton";

export default function ProductPage() {
  const product = {
    id: "product_123",
    name: "Premium Wireless Headphones",
    price: 99.99,
    category: "Electronics",
  };

  return (
    <div className="container mx-auto p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

        <div className="bg-gray-100 p-6 rounded-lg mb-6">
          <p className="text-gray-600 mb-2">Category: {product.category}</p>
          <p className="text-2xl font-bold text-green-600 mb-4">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-700 mb-6">
            High-quality wireless headphones with noise cancellation and premium
            sound quality. Perfect for music lovers and professionals.
          </p>
        </div>

        <OrderButton product={product} />
      </div>
    </div>
  );
}
