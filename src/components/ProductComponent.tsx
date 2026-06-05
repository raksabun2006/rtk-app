'use client'

import { addToCart, CartItem, removeFromCart } from "@/features/cartSlice/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hook";

// Import your custom hooks


// Mock data representing items available in your shop
const MOCK_PRODUCTS: Omit<CartItem, "quantity">[] = [
  {
    id: 101,
    name: "Premium Wireless Headphones",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
  },
  {
    id: 102,
    name: "Minimalist Leather Watch",
    price: 89.50,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
  },
  {
    id: 103,
    name: "Ergonomic Mechanical Keyboard",
    price: 159.00,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
  },
];

export const ProductComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  
  // Grab the items array from the cart state to check if a product is already added
  const cartItems = useAppSelector((state) => state.cart.items);

  const handleAddToCart = (product: Omit<CartItem, "quantity">) => {
    // Cast or structure it to match the CartItem interface expected by your slice
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  const handleRemoveFromCart = (id: number) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {MOCK_PRODUCTS.map((product) => {
          // Find if this product is already in the Redux cart state
          const cartItem = cartItems.find((item) => item.id === product.id);
          const quantityInCart = cartItem ? cartItem.quantity : 0;

          return (
            <div 
              key={product.id} 
              className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-semibold text-gray-800 line-clamp-2 min-h-[3rem]">
                    {product.name}
                  </h3>
                  <p className="text-lg font-bold text-indigo-600 mt-2">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                {/* Interactive Dynamic Actions Wrapper */}
                <div className="mt-4">
                  {quantityInCart > 0 ? (
                    /* If item is in cart, show quantity switcher */
                    <div className="flex items-center justify-between bg-indigo-50 rounded-xl border border-indigo-100 overflow-hidden h-11">
                      <button
                        onClick={() => handleRemoveFromCart(product.id)}
                        className="w-12 h-full flex items-center justify-center text-indigo-600 hover:bg-indigo-100 font-bold transition-colors"
                      >
                        -
                      </button>
                      <span className="font-semibold text-indigo-900">
                        {quantityInCart} in Cart
                      </span>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-12 h-full flex items-center justify-center text-indigo-600 hover:bg-indigo-100 font-bold transition-colors"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    /* Default state if item isn't in cart */
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium h-11 rounded-xl transition-all shadow-sm active:scale-[0.98]"
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductComponent;