import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const NavBar = () => {

  const cart = useCart()
  console.log(cart.length);
  
  return (
    <nav className='bg-white text-black px-6 py-4 flex justify-between item-center'>
      <Link to='/' className='tex-black font-extrabold text-2xl'>Food App</Link>
      <div className='flex md:gap-4'>
        <Link to='/products'>Products</Link>
        <Link to='/cart'>Cart</Link>
      </div>
    </nav>
  )
}

export default NavBar