import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { addCart } from '../features/cart/cartSlice';
import toast from 'react-hot-toast';

const ProductsList = () => {
      const products = useSelector(state => state.products.list);
      const dispatch = useDispatch()
  return (
    <div className="bg-gray-300 w-full min-h-screen p-4 flex justify-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        
      { products.map((p)=> (
        <div key={p.id} className="bg-white rounded-xl h-[40vh] shadow p-4 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="text-gray-700 font-medium">Price: {p.price}</p>
          </div>

          <button onClick={()=> {
            dispatch(addCart(p));
            toast.success("Item added to cart");
          }} className="mt-4 bg-blue-500 cursor-pointer text-white py-2 rounded-md font-semibold hover:bg-blue-600 transition">
            Add to Cart
          </button>
        </div>
      ))

      }

      </div>
    </div>
  )
}

export default ProductsList
