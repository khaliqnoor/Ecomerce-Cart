import React from 'react'
import ProductsList from '../components/productsList'
import { ShoppingCart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useSelector } from 'react-redux'

const Home = () => {
  const navigate = useNavigate()
  const totalQuantity = useSelector((state) => state.cart.totalQuantity)
  return (
    <>
    <Toaster  />
    <div className='w-full min-h-screen bg-white/30 flex items-center flex-col'>
      <div className='flex items-center justify-between w-[60vw] mt-10 mb-3'>
      <h1 className='text-xl font-bold'>All Products</h1>
          <div className="relative cursor-pointer" onClick={() => navigate('/cart')}>
      <ShoppingCart size={24} strokeWidth={2} />
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {totalQuantity}
        </span>
      )}
    </div>
      </div>
      <ProductsList />
    </div>
    </>
  )
}

export default Home
