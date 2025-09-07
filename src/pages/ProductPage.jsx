import React, { useEffect, useState } from 'react'
import ProdcutCard from '../components/ProdcutCard';

const ProductPage = () => {

  const [products, setProducts] = useState([])
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProducts(data));
  }, [])

  console.log(products)
  return (
    <section className='md:py-8 container mx-auto  py-5'>

      <h2 className='md:text-4xl text-center font-bold leading-tight '>All Products</h2>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mx-auto md:py-8 py-5'>
        {products.map((p) => (
          <ProdcutCard key={p?.id} product={p} />
        ))}
      </div>

    </section>
  )
}

export default ProductPage