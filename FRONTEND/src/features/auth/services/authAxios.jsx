import  axios  from "axios"

const backendUrl = "http://localhost:6001/auth/"
const api = axios.create({
    baseURL: backendUrl,
    withCredentials: true,
})

export const registerUser = async ({ email, username, password }) => {
    try {
        const response = await api.post("/register", { email, username, password });
        return response.data;
    } catch (err) {
        console.log(err);
    }
}

export const loginUser = async ({ email, password }) => {
    try {
        const response = await api.post("/login", { email, password });
        return response.data;
    } catch (err) {
        console.log("login User Error..." + err);
    }
}

export const logoutUser = async () => {
    try {
        const response = await api.get("/logout");
        return response.data;
    } catch (err) {
        console.log(err);
    }
}

export const userInfo = async () => {
    try {
        const response = await api.get("/userInfo");
        return response.data;
    } catch (err) {
        console.log(err);
    }

} 