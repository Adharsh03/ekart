import Image from "next/image";

export default function Banner() {
  return (
    <div className="w-full  bg-[#e5e9f2] rounded-2xl flex flex-col my-10 md:flex-row items-center justify-between min-h-[300px]">
      <div className="">
        <Image
          src="/banner/speaker.png"
          height={350}
          width={200}
          alt="speaker"
          className="object-contain"
        />
      </div>

      <div className="text-center">
        <div className="w-[310px]">
          <h1 className="text-3xl font-bold">
            Level Up Your Gaming Experience
          </h1>
          <p className="mt-1 text-gray-500 font-md">
            From immersive sound to precise controls - everything you need to
            win
          </p>

          <button className="mt-4 bg-orange-400 p-4 rounded-xl text-white hover:bg-orange-600">Buy Now</button>
        </div>
      </div>

      <div className="flex pr-10 justify-around gap-1">
        <Image src="/banner/x1.png" height={350} width={200} alt="xbox-controller" className="object-contain"/>
        
      </div>
    </div>
  );
}
