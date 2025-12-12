import { Instagram, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"

export default function Footer(){
    return(
        <div > 
            <footer className="flex flex-col gap-y-5 py-5 md:px-10 ">
                <div className="flex items-center justify-between">
                    <div className="">
                        <h2 className="text-2xl font-bold"><span className="text-orange-400">E</span>kart</h2>
                    </div>

                    <div className="flex gap-2">
                        <Link href=""><Instagram size={20} color="gray"/></Link>
                        <Link href=""><Linkedin size={20} color="gray"/></Link>
                        <Link href=""><Twitter size={20} color="gray"/></Link>
                    </div>
                </div>

                <div className="flex items-center justify-between ">
                    <div className="flex gap-2 ">
                        <Link className="text-gray-400 font-bold text-md hover:text-black hover:underline " href="">About</Link>
                        <Link className="text-gray-400 font-bold text-md hover:text-black hover:underline " href="">Services</Link>
                        <Link className="text-gray-400 font-bold text-md hover:text-black hover:underline " href="">Contact</Link>
                    </div>

                    <div>
                        <p className="text-gray-400 font-bold">All right reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}