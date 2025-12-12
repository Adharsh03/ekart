"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import NavDropDown from "./NavDropDown";
import { useAuth } from "@/context/AuthContext";

export default function NavBar() {

  const [open, setOpen] = useState(false);
  const { isLoggedIn } = useAuth();
  const router = useRouter();


  return (
    <nav className="fixed top-0 left-0 z-50 border-b w-full bg-white/80 backdrop-blur-md dark:bg-black/80">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="text-4xl font-bold tracking-tight">
          <span className="text-orange-400">E</span>kart
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavItem href="/home">Home</NavItem>
          <NavItem href="/shop">Shop</NavItem>
          <NavItem href="/about">About</NavItem>
          <NavItem href="/contact">Contact</NavItem>

          {!isLoggedIn ? (
            <>
              <button
                className="px-4 py-2 bg-orange-500 rounded-md text-white hover:bg-orange-600 transition"
                onClick={() => router.push("/login")}
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              <NavDropDown />
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
          >
            <div className="flex flex-col gap-4 px-6 py-4">
              <NavItem href="/home">Home</NavItem>
              <NavItem href="/shop">Shop</NavItem>
              <NavItem href="/about">About</NavItem>
              <NavItem href="/contact">Contact</NavItem>
              {!isLoggedIn ? (
                <>
                  <button
                    className="px-4 py-2 bg-orange-500 rounded-md text-white hover:bg-orange-600 transition"
                    onClick={() => router.push("/login")}
                  >
                    Sign In
                  </button>
                </>
              ) : (
                <>
                  <NavDropDown />
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavItem({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "text-gray-700 hover:text-orange-600 transition text-lg font-medium"
      )}
    >
      {children}
    </Link>
  );
}
