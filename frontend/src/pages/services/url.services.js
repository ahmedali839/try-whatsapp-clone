import axios from "axios"

// const backedUrl = axios('http://localhost.:8020/api')
const backedUrl = `${import.meta.env.VITE_BACKEND_URL}/api`

const axiosInstance = axios.create({
    baseURL: backedUrl,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
})

export default axiosInstance;