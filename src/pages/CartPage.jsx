import React from 'react'
import { useCart } from '../context/CartContext'

const CartPage = () => {


  const { cart, removeFromCart, updateQty } = useCart()


  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0)

  console.log(total);

  return (
    <section className='md:py-8 container mx-auto  py-5'>

      <h2 className='md:text-4xl text-center font-bold leading-tight '>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className='flex justify-between items-center border-b py-5'>
              <div className='flex items-center gap-4'>
                <img src={item.image} alt={item.title} className='h-20 w-20 object-contain' />
                <span> {item?.title.slice(0, 30)}... </span>
              </div>
              <div className='flex items-center gap-3'>
                <button onClick={() => updateQty(item.id, item.qty - 1)} className='px-2 py-2 rounded-full bg-blue-500 hover:bg-blue-600'>-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} className='px-2 py-2 rounded-full bg-blue-500 hover:bg-blue-600'>+</button>
                <span>Rs. {(item.price * item.qty).toFixed(2)}</span>
                <button onClick={() => removeFromCart(item.id)} className='px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg'>Remove</button>
              </div>
            </div>
          ))}
          <h3 className='text-xl font-semibold mt-5'>Total : Rs. {total.toFixed(2)}</h3>
        </div>
      )}
    </section>
  )
}

export default CartPage