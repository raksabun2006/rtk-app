'use client'
import { addToCart, CartItem, removeFromCart } from "@/features/cartSlice/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import React from "react";
// Import your custom hooks (or standard useDispatch/useSelector if preferred)
 // Adjust path to your slice

export const CartComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  
  // Access the cart state from your Redux store
  const { items, totalQuantity, totalAmount } = useAppSelector((state) => state.cart);

  const handleAddItem = (item: CartItem) => {
    dispatch(addToCart(item));
  };

  const handleRemoveItem = (id: number) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-100 font-sans">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">
        Shopping Cart
      </h2>
      
      {items.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg font-medium">Your cart is empty.</p>
          <p className="text-sm mt-1">Add some items to get started!</p>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-gray-100">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-4 group">
                {/* Product Image */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 object-cover rounded-lg border border-gray-200 shadow-sm"
                />
                
                {/* Product Details */}
                <div className="flex-1 min-w-0 pl-4">
                  <h4 className="text-base font-semibold text-gray-900 truncate">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500 mt-0.5">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-center px-4">
                  <button 
                    onClick={() => handleRemoveItem(item.id)} 
                    className="w-8 h-8 flex items-center justify-center rounded-l bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-semibold text-gray-800 bg-gray-50 h-8 flex items-center justify-center border-t border-b border-gray-100">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => handleAddItem(item)} 
                    className="w-8 h-8 flex items-center justify-center rounded-r bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Total Price for this item line */}
                <div className="w-24 text-right">
                  <p className="text-base font-bold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Cart Summary Panel */}
          <div className="mt-6 pt-6 border-t-2 border-gray-200 bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Total Items:</span>
              <span className="font-medium text-gray-900">{totalQuantity}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-1 border-t border-gray-200">
              <span>Total Amount:</span>
              <span className="text-indigo-600">${totalAmount.toFixed(2)}</span>
            </div>
            
            <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-indigo-200 transition-all text-center block">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartComponent;