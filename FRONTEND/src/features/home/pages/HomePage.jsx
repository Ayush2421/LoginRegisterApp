import { useNavigate } from "react-router-dom"
import { AuthHooks } from "../../auth/hooks/authHooks";

export default function HomePage() {
    const navigate = useNavigate()
    const {handleLogout} = AuthHooks();
    
    const handleLogoutBtn = async ()=>{
        await handleLogout();
        console.log("Logout SuccessFul!!!");
        navigate("/")
    }

    return (
        <>
            <h1>HomePage</h1>
            <button onClick={handleLogoutBtn}>logout</button>
        </>
    )
}