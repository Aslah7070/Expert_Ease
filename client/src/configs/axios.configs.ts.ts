import axios from "axios"
import { env } from "./env.configs"

const BASE_URL=env.API_URL
const axiosInstance=await axios.create({
    baseURL:BASE_URL,
     headers: {'Content-Type': 'application/json'}
})


// axiosInstance.interceptors.request.use((config)=>{
//     const {accessToken}
// })


export {axiosInstance}