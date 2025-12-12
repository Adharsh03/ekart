"use client"

import { decreaseCount, deleteProduct, getCartItems, increaseCount } from "@/lib/api";
import { ProductProps } from "@/types/ProductProps";
import { useEffect, useState } from "react";

export default function CartTable(){

    const [product, setProduct] = useState<ProductProps[]>([]);
    
    useEffect(()=> {
        const fetchCart = async() => {
            const data = await getCartItems();
            
            const normalized = data.map((item: any) => ({
                ...item,
                id: item.id ?? item.product_id ?? item.cart_item_id,
            }));

            setProduct(normalized);
        };
        fetchCart();
    },[]);

    
    const handleIncrease = async(id:number) => {
        try{
            await increaseCount(id);

            setProduct(prev => prev.map(item => item.id === id ? {...item, quantity : item.quantity + 1} : item));
        }catch(err){
            console.log(err);
        }
    }


    const handleDecrease = async(id: number) => {
        try{
            await decreaseCount(id);

            setProduct(prev => prev.map(item => item.id===id ? {...item, quantity: item.quantity - 1}: item));
        }catch(err){
            console.log(err);
        }
    }

    const handleDelete = async(id: number) => {
        try{
            await deleteProduct(id);
        }catch(err){
            console.log(err);
        }

        setProduct(prev => prev.filter(item => item.id !== id));
    }

    return( 
        <table className="min-w-full border-collapse ">
            <thead className="bg-gray-100">
                <tr>
                    <th className="p-4">Product Details</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Subtotal</th>
                </tr>
            </thead>
            <tbody>
                {Array.isArray(product) && product.map((item) => (
                    <tr key={item.id} className="">
                        <td className=" p-4 flex items-center">
                            <img src={item.images[0]} alt={item.title} className="w-16 h-16 object-cover mr-4" />
                            <span>{item.title}</span>
                            <button 
                                onClick={()=>handleDelete(item.id)}
                                className="text-orange-500 ml-4 hover:underline">
                                Remove
                            </button>
                        </td>
                        <td className="">${Number(item.price).toFixed(2)}</td>
                        <td className=" p-4 flex items-center justify-center">
                            <button 
                                onClick={()=>handleDecrease(item.id)}
                                className="p-1 bg-gray-200 border border-gray-400 rounded-lg disabled:opacity-50"
                                disabled={item.quantity===1}>
                                -
                            </button>
                            <span className="mx-4">{item.quantity}</span>
                            <button 
                                onClick={()=> handleIncrease(item.id)}
                                className="p-1 bg-gray-200 border border-gray-400 rounded-lg">
                                +
                            </button>
                        </td>
                        <td className=" p-4">${(Number(item.price) * Number(item.quantity)).toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}