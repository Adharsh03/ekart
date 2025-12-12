import Image from "next/image";
import { HeadBannerProps } from "@/types/HeadBannerProps";
import { useRouter } from "next/navigation";
export default function HeadBanner({
  id,
  title,
  subtitle,
  button,
  image,
}: HeadBannerProps) {

  const router = useRouter();

  const nextPage = (id:string) => {
    router.push(`http://localhost:3000/product/${id}`);
  };

  return (
    <div className="w-full bg-[#e5e9f2] rounded-2xl p-10 flex flex-col mt-5 md:flex-row items-center justify-between min-h-[300px] mt-[40px]">
      <div className="max-w-xl">
        <p className="text-orange-500 font-semibold text-md mb-3">{subtitle}</p>

        <h1 className="text-4xl font-extrabold text-gray-600 leading-snug">
          {title}
        </h1>

        <div className="flex items-center gap-6 mt-6">
          <button className="bg-orange-400 rounded-full px-6 py-3 text-white font-bold hover:bg-orange-600">
            {button}
          </button>
          <button onClick={()=>nextPage(id)} className="text-gray-700 flex items-center gap-2">
            Find More
          </button>
        </div>
      </div>

      <div className="mt-10 md:mt-0">
        <Image src={image} alt="Product Image" width={350} height={350} className="object-contain" />
      </div>
    </div>
  );
}
