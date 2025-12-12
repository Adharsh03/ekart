"use client"
import { ProductProps } from "@/types/ProductProps"
import { createContext, ReactNode, useContext, useState } from "react";

type CartContextType = {
    cart: ProductProps[];
    addToCart: (produt: ProductProps) => void;
    removeFromCart: (id:number) => void;
    updateQuantity: (id:number, quantity:number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({children} : {children: ReactNode}){
    const [cart, setCart] = useState<ProductProps[]>([]);

    const addToCart = (product: ProductProps) => {
        setCart((prev)=> [...prev, product]);
    }
    
    const removeFromCart = (id: number) => {
        setCart((prev) => prev.filter((item)=> item.id !== id));
    };

    const updateQuantity = (id:number, quantity: number) => {
        setCart((prev)=> prev.map((item) => item.id ===id ? {...item,quantity: Math.max(1,item.quantity+quantity)}: item))
    };


    return(
        <CartContext.Provider value={{cart, addToCart,removeFromCart, updateQuantity}}>{children}</CartContext.Provider>
    )
}

export function useCart(){
    const context = useContext(CartContext);
    if(!context){
        throw new Error("UseCart Must be Error");
    }
    return context;
}