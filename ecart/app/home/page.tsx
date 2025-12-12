"use client"

import BannerCaro from "@/components/BannerCaro";
import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import Subscribe from "@/components/Subscribe";
import Banner from "@/components/Banner";
import SearchComponent from "@/components/SearchButton";

export default function Page(){
    return(
        <div>
            <div className="mt-[100px]"> 
                <SearchComponent />
            </div>
            <BannerCaro/>
            <ProductGrid/>
            <FeatureGrid/>
            <Banner />
            <Subscribe/>
            <Footer/>
        </div>
    )
}