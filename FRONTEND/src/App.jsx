import "./features/auth/styles/authStyle.css"
import "../index.css"
import Router from "./Routers";
import { AuthContextProvider } from "./features/auth/contexts/AuthContextProvider";

export default function App() {
    return (
        <>
            <AuthContextProvider>
                    <Router />
            </AuthContextProvider>
        </>
    )
}