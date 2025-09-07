import React from 'react'
import { Link } from 'react-router-dom'

const ProdcutCard = ({ product }) => {
  return (
    <div className='border rounded-lg p2 shadow hover:shadow-lg transition'>
      <Link to={`/products/${product?.id}`} >
        <img src={product?.image} alt={product?.title} className='h-40 mx-auto' />
        <div className='flex p-2'>
          <div className='w-3/4 '>
            <h3 className='text-lg font-medium'>{product?.title.slice(0, 16)}...</h3>
            <p className='text-sm text-black/70'>{product?.description.slice(0, 25)}...</p>
          </div>
          <div className='w-1/4'>
            <p className='px-2 py-1 bg-green-300 rounded-full text-center'>{product?.rating?.rate}★</p>
            <p>Rs. {product?.price}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProdcutCard