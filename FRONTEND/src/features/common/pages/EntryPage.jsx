import {useNavigate} from "react-router-dom";

export default function EntryPage() {
    const navigate = useNavigate();
    const handleBtnClick =(evt)=>{
        const {name} = evt.target;
        name==="Login"
        ? navigate("/login")
        : navigate("/register")
    }
    return (
        <>
            <h1>Default Page</h1>
            <button name="Login" onClick={handleBtnClick}>Login</button>
            <button name="Register" onClick={handleBtnClick}>Register</button>
        </>
    )
}