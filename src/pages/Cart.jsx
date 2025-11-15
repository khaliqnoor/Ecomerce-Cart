import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { resetCart, removeCart } from "../features/cart/cartSlice";
import toast, { Toaster } from "react-hot-toast";

function CartPage() {
  const { items, totalQuantity, totalPrice } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <>
    <Toaster />
    <div className="w-full min-h-screen p-4">
      <h1 className="font-bold text-xl ">Your Cart</h1>

      {items.length === 0 && <p className="text-gray-400">Cart is empty.</p>}

      {items.map(item => (
        <div 
          key={item.id}
          style={{ 
            border: "1px solid #ddd", 
            padding: "10px", 
            margin: "10px", 
            borderRadius: "8px" 
          }}
          className="bg-gray-200 shadow shadow-gray-700 "
        >
          <h2 className="font-semibold text-[13px]">{item.title}</h2>
          <p className="text-gray-700 font-semibold">Price: ${item.price}</p>
          <p className="text-gray-600 font-semibold ">Quantity: {item.quantity}</p>

          <button className="hover:bg-red-800 bg-red-600 font-semibold text-white rounded-sm px-2 items-center mt-2 cursor-pointer" onClick={() => {
            dispatch(removeCart(item.id));
            toast.success("Item Removed")
            }}>
            Remove
          </button>
        </div>
      ))}

      <hr className=" bg-gray-300  border-none h-1 " />
     <div className="ml-4 mt-4">
      <h3 className="font-semibold text-[13px]">Total Items: {totalQuantity}</h3>
      <h3 className="font-semibold text-[13px] text-gray-700" >Total Price: ${totalPrice}</h3>

      {items.length > 0 && (
        <button className="hover:bg-red-800 bg-red-600 font-semibold text-white rounded-sm px-2 items-center mt-2 cursor-pointer" onClick={() => {
          dispatch(resetCart());
          toast.success("Cart reset Successfully")
          }}>
          Clear Cart
        </button>
      )}
      </div>
    </div>
    </>
  );
}

export default CartPage;
