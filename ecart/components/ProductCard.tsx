import { Heart } from "lucide-react"
import { ProductProps } from "@/types/ProductProps"
import Link from "next/link"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { handleAddToCart } from "@/lib/api"
import { getToken } from "@/utils/auth"

export default function ProductCard({product}: {product: ProductProps}){
    const router = useRouter();

    const movePage = () => {
        router.push(`product/${product.id}`)
    }

    const addCart =  async (e:React.MouseEvent) => {
        e.stopPropagation();
        const token = typeof window !== "undefined" ? getToken() : null;

        if(!token){
            toast.error("Please Login First");
            return router.push("/login");
        }

        try{
            await handleAddToCart(product.id, token);
            toast.success(`${product.title} added to cart 🛒`);
        }catch(err){
            console.log(err);
            toast.error("Failed to add")
        }
        
    }   

    return(
        <div className="rounded-xl shadow-sm p-4 border border-gray-300 hover:shadow-lg hover:border-gray-500 transition " onClick={movePage}>
            <div className="flex justify-end">
                <button className="p-2 hover:bg-gray-100 rounded-full">
                    <Heart size={20}/>
                </button>
            </div>

            <div className="flex justify-center mb-3">
                <img src={product.images[0]} alt="Product Image" height={160} width={160} className="object-contain h-40"/>
            </div>
            <h3 className="font-semibold text-lg">{product.title}</h3>
            <p className="text-sm text-gray-500">{product.rating}</p>
            <p className="text-xl font-bold mt-2">{product.price}</p>
            <Link href={"#"}><button className="mt-3 w-full bg-black text-white rounded-lg py-2 hover:bg-gray-800">Buy Now</button></Link>
            <button onClick={addCart}  className="mt-3 w-full bg-black text-white rounded-lg py-2 hover:bg-gray-800">Add Cart 🛒</button>
        </div>
    )
}