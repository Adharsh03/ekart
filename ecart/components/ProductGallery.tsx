import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images }: { images: string[] }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div>
        <div className="flex justify-center items-center h-[500px] w-[800px] gap-10 bg-gray-100 place-items-center">
      <Image
        src={activeImage}
        alt="product image"
        height={350}
        width={350}
        className="object-contain "
      />
    </div>

    <div className="flex gap-7 mt-2">
        {
            images.map((img,index) => (
                <div className="border border-gray-300" key={index} onClick={()=>setActiveImage(img)}>
                    <Image src={img} alt="img" height={200} width={180}/>
                </div>
            ))
        }
    </div>

        
    </div>
    
  );
}
