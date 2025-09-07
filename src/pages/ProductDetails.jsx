import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductDetails = () => {

  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { addToCart } = useCart()
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => response.json())
      .then(data => setProduct(data));
  }, [id])

  console.log(product);

  if (!product) return <p>Loading Product Details...</p>

  return (
    <section className='md:py-8 py-5 container mx-auto max-w-7xl'>


      <div className='flex flex-col md:flex-row gap-6 '>
        <div className='md:w-1/2 flex justify-center items-center'>

          <img src={product?.image} alt={product?.title} className='h-96 ' />
        </div>


        <div className='md:w-1/2 flex flex-col gap-3'>
          <h2 className='md:text-3xl text-xl font-bold leading-tight'>{product?.title}</h2>
          <div className='flex gap-6 justify-start items-center'>
            <p className='text-black/70'><span className='text-green-700 text-lg font-semibold'>Rs.</span>{product?.price}</p>
            <p className='px-3 py-1 bg-green-300 rounded-lg text-center'>{product?.rating?.rate}★</p>
          </div>
          <p className='text-black/70'><span className='text-black font-medium'>Category :</span> {product?.category}</p>
          <p className='text-black/70'>{product?.description}</p>


          <button onClick={() => addToCart(product)} className='text-white mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded w-fit'>Add to Cart</button>
        </div>
      </div> </section>
  )
}

export default ProductDetails