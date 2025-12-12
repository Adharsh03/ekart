import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { removeToken } from "@/utils/auth";

export default function NavDropDown() {
  const router = useRouter();
  const [open, setopen] = useState(false);
  const dropDownRef = useRef<HTMLDivElement>(null);
  const logout = () => {
    removeToken();
    router.push("/login");
    window.location.reload();
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(e.target as Node)
      ) {
        setopen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative inline-block w-full" ref={dropDownRef}>
      <button
        onClick={() => setopen(!open)}
        className="px-4 py-2 bg-orange-400 rounded-md text-white hover:bg-orange-600 transition w-full"
      >
        Menu
      </button>

      <AnimatePresence>
        {open && (
        <motion.div initial={{height:0}} animate={{height:"auto"}} exit={{height:0}}>
          <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md">
          <button onClick={()=>router.push("/profile")} className="block w-full text-black px-3 py-2 hover:bg-gray-100">
            My Profile
          </button>
          <button
            onClick={() => router.push("/cart")}
            className="block w-full text-black px-3 py-2 hover:bg-gray-100"
          >
            My Cart
          </button>
          <button onClick={()=>router.push("/orders")} className="block w-full text-black px-3 py-2 hover:bg-gray-100">
            My Orders
          </button>
          <button
            onClick={logout}
            className="block w-full text-black px-3 py-2 hover:bg-gray-100"
          >
            Log Out
          </button>
        </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
