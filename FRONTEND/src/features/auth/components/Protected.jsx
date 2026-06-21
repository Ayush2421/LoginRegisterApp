import { Navigate } from "react-router";
import { AuthHooks } from "../hooks/authHooks";

const Protected = ({children}) => {
    const { loading, userInformation } = AuthHooks()
    if(loading){
        return (<main><h1>Loading...</h1></main>)
    }
    if(!userInformation){
        return <Navigate to={'/'} />
    }
    return children
}

export default Protected