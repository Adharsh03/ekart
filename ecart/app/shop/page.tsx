"use client"
import ProductCard from "@/components/ProductCard"
import { useState, useEffect } from "react";
import { ProductProps } from "@/types/ProductProps";
import SearchComponent from "@/components/SearchButton";
import Footer from "@/components/Footer";
import Pagination from "@/components/Pagination";

export default function Page(){
    const [data, setData] = useState<{
        page:number;
        limit:number;
        totalItems: number;
        totalPages: number;
        data: ProductProps[];
    }|null>(null);
    
    const [page, setPage] = useState(1);
    const limit = 12;

    const fetchProducts = async() => {
        const res = await fetch(`http://localhost:5000/product?page=${page}&limit=${limit}`);
        const result = await res.json();
        setData(result);
    }

    useEffect(()=> {
        fetchProducts();
      },[page]);
    
    return(
        <div>
            <div className="m-[60px] mt-[90px] bg-white">
            <SearchComponent/>
            <h1 className="text-2xl">All Products</h1>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {
                    data?.data.map((item)=> (
                        <ProductCard key={item.id} product={item}/>
                    ))
                }
            </div>
        </div>

        <div>
            <Pagination page={page} totalPage={data?.totalPages} onPageChange={(p)=> setPage(p)}/>
        </div>

        
        <div className="border-t">
            <Footer/>
        </div>
        </div>
    )
}