import React, { createContext, useContext, useState } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const addToCart = (product) => {
        setCart((prev) => {
            const exists = prev.find((item) => item.id === product?.id);


            if (exists) {
                toast.success("Increased Quantity")
                return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
            }
            toast.success("Product added to cart")
            return [...prev, { ...product, qty: 1 }]
        })
    }


    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id))
        toast.error("Product removed from cart")
    }

    const updateQty = (id, qty) => {
        if (qty <= 0) {
            removeFromCart(id)
        } else {
            setCart((prev) => prev.map((item) => item.id === id ? { ...item, qty } : item))
            toast.success("Quantity Updated")
        }
    }
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)