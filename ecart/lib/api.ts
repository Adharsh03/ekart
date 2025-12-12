import { getToken } from "@/utils/auth";
import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:5000",
    withCredentials: true,
})

api.interceptors.request.use((config)=> {
    if(typeof window !== "undefined"){
        const token = getToken();
        console.log("Interceptor Token: ",token);
        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }
    }
    return config;
});

export const getAllProducts = async() => {
    try{
        const response = await api.get("/allproduct");
        return response.data;
    }catch(error){
        console.log("Unable to fetch the product",error);
        return [];
    }
}

export const getProductsById = async(id:number) => {
    try{
        const response = await api.get(`/product/${id}`);
        return response.data;
    }catch(error){
        console.log("unable to fetch the product",error);
        return null;
    }
}

export const handleAddToCart = async(productId: number, token: string) => {
    try{
        const res = await api.post("/cart/add", {
            product_id : productId,
            quantity: 1,
        },
        {
            headers:{
                Authorization: `Bearer ${token}`,
            },
        }
    );
    console.log(res.data);
    }catch(err){
        console.log(err);
    }
}

export const getCartItems = async() => {
    try{
        const res = await api.get("/cart/items");
        return res.data;
    }catch(err){
        console.log("error");
        return [];
    }
}

export const increaseCount = async(productId: number) => {
    try{
        const res = await api.put("/cart/increasecount",{
            product_id: productId,
        });
        return res.data;    
    }catch(err){
        console.log("error");
    }
}

export const decreaseCount = async(productId: number) => {
    try{
        const res = await api.put("/cart/decreasecount",{
            product_id: productId,
        });
        return res.data;
    }catch(err){
        console.log("error");
    }
}

export const deleteProduct = async(productId: number) => {
    try{
        const res = await api.delete("/cart/deletepro",{
            data: {
                product_id : productId,
            }
        });
        return res.data;
    }catch(err){
        console.log("error");
    }
}

export const fetchAddress = async() => {
    try{
        const res = await api.get("/address/getaddress");
        return res.data;
    }catch(err){
        console.log("error");
    }
}