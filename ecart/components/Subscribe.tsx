export default function Subscribe(){
    return(
        <div className="mt-15 mb-2">
            <div className="text-center mb-3">
                <h1 className="text-3xl font-bold">Subscribe now & get 20% off</h1>
                <p className="text-gray-500 font-md">Loreum Ipsum is simply dummy text of the printing and typesetting industry</p>
            </div>

            <div className="flex justify-center ">
                <input type="email" placeholder="Enter your email id" className="p-1 h-[50px] w-[500px] border border-gray-300 rounded-xl focus:border-gray-300"/>
            </div>
        </div>
    )
}