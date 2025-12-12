export interface ProductProps{
    id: number;
    title: string;
    description: string;
    rating: number;
    quantity: number;
    price: number;
    images: string[];
    specifications?:{
        [key:string]:string|number|boolean
    }
}