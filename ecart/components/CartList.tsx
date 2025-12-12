"use client"
import { ProductProps } from "@/types/ProductProps";
import CartTable from "./CartTable"
import { useEffect, useState } from "react";
import { getCartItems } from "@/lib/api";

export default function CartList(){
    
    const [product, setProduct ] = useState<ProductProps[]>([]);

    useEffect(()=> {
        const fetchCart = async() => {
            const data = await getCartItems();
            setProduct(data);
        }
        fetchCart();
    },[])
    
    
    return(
        <div className="m-3">
            <div className="flex justify-between">
                <h1 className="text-2xl">Your Cart</h1>
                <h3 className="text-2xl font-bold text-gray-400"> {product.length}  Items</h3>
            </div>
            <hr className="border border-gray-300 mt-6"/>

            <div className="mt-2">
                <CartTable />    
            </div>
        </div>
    )
}