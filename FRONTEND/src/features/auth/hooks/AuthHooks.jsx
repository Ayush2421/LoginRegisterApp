import { useContext } from "react";
import { authContext } from "../contexts/AuthContextProvider";
import { loginUser, logoutUser, registerUser, userInfo } from "../services/authAxios";

export function AuthHooks(){
    const { userInformation, setUserInformation, loading, setLoading} = useContext(authContext);

    async function handleRegister({email, username, password}){
        setLoading(true);
        try{
            const response = await registerUser({email, username, password})
            setUserInformation(response.userInfo);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }

    async function handleLogin({email, password}){
        setUserInformation(null);
        setLoading(true);
        try{
            const response = await loginUser({email, password})
            setUserInformation(response.userInfo);
        }catch(err){
            console.log("handle Login Unsuccessfull..." + err);
        }finally{
            setLoading(false);
        }
    }

    async function handleLogout(){
        setLoading(true);
        try{
             await logoutUser()
            setUserInformation(null);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }
    
    async function handeUserInfo(){
        setLoading(true);
        try{
            const response = await userInfo()
            setUserInformation(response.userInfo);
        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }
    }

    return {userInformation ,loading, handleRegister, handleLogin, handleLogout, handeUserInfo}

}