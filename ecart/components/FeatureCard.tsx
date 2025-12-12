import { FeatureProps } from "@/types/FeatureProps";
import Image from "next/image";
export default function FeatureCard({feature} : {feature: FeatureProps}){
    return(
        <div className="relative w-[360px] h-[480px] rounded-2xl overflow-hidden shadow-md">
            <Image src={feature.image} alt="Products Description" fill className="object-cover"/>

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent hover:inset-0 hover:bg-gradient-to-t hover:from-black/80 hover:via-black/40 hover:to-transparent"></div>

            <div className="absolute bottom-5 left-5 text-white space-y-2">
                <h3 className="bottom-30 left-4 text-2xl text-gray-200 font-extrabold ">{feature.title}</h3>
                <p className=" text-sm w-[170px] leading-tight">{feature.description}</p> 

                <button className="bg-orange-400 p-2 text-white hover:bg-orange-600 ">Explore</button>
            </div>
            
        </div>
    )
}