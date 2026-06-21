import {createContext, useState} from "react"

export const authContext = createContext();


export function AuthContextProvider({children}){
    const [userInformation, setUserInformation] = useState(null);
    const [loading, setLoading] = useState(false);

    const data ={
        userInformation, setUserInformation, 
        loading, setLoading
    }

    return (
        <authContext.Provider value={data}>
        {children}
        </authContext.Provider>
    )
}
