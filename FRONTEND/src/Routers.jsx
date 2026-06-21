import { createBrowserRouter, RouterProvider } from "react-router-dom"
import RegisterPage from "./features/auth/pages/RegisterPage"
import LoginPage from "./features/auth/pages/LoginPage"
import HomePage from "./features/home/pages/HomePage"
import EntryPage from "./features/common/pages/EntryPage"
import Protected from "./features/auth/components/Protected"


export default function Router() {
    const route = createBrowserRouter([
        {
            path: "/",
            element: <EntryPage />
        },
        {
            path: "/register",
            element: <RegisterPage />
        },
        {
            path: "/login",
            element: <LoginPage />
        },
        {
            path: "/home",
            element: <Protected><HomePage /></Protected>
        }
    ])
    return (
        <>
            <RouterProvider router={route} />
        </>
    )
}