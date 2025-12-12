"use client"

import { getToken } from "@/utils/auth";
import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType{
    isLoggedIn: boolean;
    setLoggedIn: (val: boolean) => void;
}

const AuthContext = createContext<AuthContextType>({
    isLoggedIn : false,
    setLoggedIn : ()=> {}
});

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const [isLoggedIn, setLoggedIn] = useState<boolean>(false);

    useEffect(()=> {
        const token = getToken();
        console.log(token);
        setLoggedIn(!!token);
    },[])


    return(
        <AuthContext.Provider value={{isLoggedIn, setLoggedIn}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)