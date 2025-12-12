"use client"
import { useState } from "react"
import Image from "next/image";
import Footer from "@/components/Footer";
import { AddressProps } from "@/types/AddressProps";
import { address } from "@/data/Address";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function Page() {
    const [form, setForm] = useState<AddressProps>({
        namee: "",
        phone: "",
        pincode: "",
        line1: "",
        city: "",
        states: "",
    });

    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async() => {
        try{
            const res = await api.post("/address/add", form);
            toast.success("Address added Successfully");
            router.push("/cart");
        }catch(err){
            console.log("Address cant added");
        }
    }

    return (
        <div className="flex flex-col min-h-screen">
            <div className="max-w-6xl mt-20 mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 flex-grow">
                <div>
                    <h1 className="text-3xl">Add Shipping <span className="text-orange-400">Address</span></h1>

                    <div className="mt-6 space-y-4">
                        <input type="text" name="name" placeholder="Name" className="w-full border rounded-md p-3" value={form.namee} onChange={handleChange} />
                        <input type="text" name="phone" placeholder="Phone" className="w-full border rounded-md p-3" value={form.phone} onChange={handleChange} />
                        <input type="text" name="pincode" placeholder="Pincode" className="w-full border rounded-md p-3" value={form.pincode} onChange={handleChange} />
                        <textarea name="address" id="" placeholder="Address (Area and Street)" className="w-full border rounded-md p-3" value={form.line1} onChange={handleChange} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" name="city" placeholder="City" className="w-full border rounded-md p-3" value={form.city} onChange={handleChange} />
                            <input type="text" name="state" placeholder="State" className="w-full border rounded-md p-3" value={form.states} onChange={handleChange} />
                        </div>

                        <button onClick={handleSubmit} className="w-full bg-orange-400 text-white py-3 rounded-md text-white hover:bg-orange-600">Save Address</button>
                    </div>
                </div>

                <div className="flex justify-center items-center">
                    <Image src="/address.png" alt="Shipping" height={400} width={400} className="object-contain" />
                </div>

                
            </div>

            {/* Footer */}
            <div className="mt-auto border-t">
                <Footer />
            </div>
        </div>
    );
}
