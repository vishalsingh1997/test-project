import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProdcutCard from '../components/ProdcutCard'

const LandingPage = () => {

  const [products, setProducts] = useState([])
  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=8')
      .then(response => response.json())
      .then(data => setProducts(data));
  }, [])

console.log(products)

  return (
    <>
      {/* hero section */}
      <section className='relative bg-cover bg-center h-[80vh] overflow-hidden'
        style={{ backgroundImage: "url(/img/bg.jpg)" }}
      >
        <div className='absolute inset-0 flex items-center justify-center text-center md:gap-6 gap-4 flex-col'>
          <div className='text-white flex flex-col gap-4'>
            <h1 className='md:text-7xl text-4xl font-extrabold leading-tight italic'>zomato</h1>

            <p className='md:text-3xl font-semibold text-xl'>Discover the best food & drinks in Farukh Nagar</p>

          </div>
          <Link to='/products' className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-lg" >Order Now</Link>

        </div>

      </section>

      <section className='md:py-8 container mx-auto  py-5'>

        <h2 className='md:text-4xl text-center font-bold leading-tight '>Featured Products</h2>

        <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mx-auto md:py-8 py-5'>
          {products.map((p) => (
            <ProdcutCard key={p?.id} product={p} />
          ))}
        </div>

      </section>

    </>
  )
}

export default LandingPage