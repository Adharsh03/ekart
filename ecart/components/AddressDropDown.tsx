"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AddressProps } from "@/types/AddressProps";
import { fetchAddress } from "@/lib/api";


export default function AddressDropDown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Select Address");
  const dropDownRef = useRef<HTMLDivElement>(null);

  
  const router = useRouter();

  const [address, setAddress] = useState<AddressProps[]>([]);

  useEffect(()=> {
    const handleAddress = async() => {
        const data = await fetchAddress();
        setAddress(data);
    };
    handleAddress();
  },[])
  console.log(address);
  const add: AddressProps[] = address;

  const moveAddress = () => {
    router.push("/address");
  };

  const formatAddress = (item: AddressProps) => {
    return `${item.namee}, ${item.line1}, ${item.city}, ${item.states}, ${item.pincode}`;
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative w-full" ref={dropDownRef}>
      <button
        className="w-full border border-gray-300 px-4 py-2 rounded-md flex justify-between items-center bg-white"
        onClick={() => setOpen(!open)}
      >
        <span>{selected}</span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 bg-white mt-1 border border-gray-200 rounded-md shadow-md z-10">
          <ul className="max-h-60 overflow-auto">
            {add.map((item, i) => (
              <li
                className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
                key={i}
                onClick={() => {
                  setSelected(formatAddress(item));
                  setOpen(false);
                }}
              >
                {formatAddress(item)} 
                <button className="px-5 hover:underline">delete</button>
              </li>
            ))}

            <li
              className="px-4 py-3 font-medium cursor-ponter hover:bg-gray-100"
              onClick={moveAddress}
            >
              + Add New Address
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
