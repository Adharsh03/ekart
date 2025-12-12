import { useRouter } from "next/navigation";
import ProductCard from "./ProductCard";
import { useEffect, useState } from "react";
import { getAllProducts } from "@/lib/api";
import { ProductProps } from "@/types/ProductProps";


export default function ProductGrid(){
  const [products, setProducts] =  useState<ProductProps[]>([]);
  const router = useRouter();

  const shopPage = () => {
    router.push("/shop")
  }

  useEffect(()=> {
    const fetchProducts = async () => {
        try{
            const fetchedProducts = await getAllProducts();
            setProducts(fetchedProducts);
        }catch(err){
            console.log("Error Fetching Products",err);
        }

    }   
    fetchProducts();
  },[])

  
    return(
        <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 px-4 mt- 6">Popular Products</h2>

            <div className="px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {
                    products.slice(0,8).map((x)=>(
                        <ProductCard key={x.id} product={x}/>
                    ))
                }
            </div>

            <div className="flex justify-center">
                <button onClick={shopPage} className="px-4 py-3 border border-gray-300 text-gray-300 font-bold rounded-md mt-2 hover:cursor-pointer hover:underline hover:font-extrabold">See More</button>
            </div>
        </div>
    )
}